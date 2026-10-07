import crypto from "crypto";
import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "product-images";
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
]);

const ALLOWED_IMAGE_TYPES = new Set([
    "primary",
    "secondary",
    "info",
]);

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

async function requireSuperAdmin() {
    const authClient = await createClient();

    const {
        data: { user },
        error: userError,
    } = await authClient.auth.getUser();

    if (userError || !user) {
        return {
            authorized: false,
            user: null,
        };
    }

    const { data: profile, error: profileError } =
        await authClient
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .single();

    if (
        profileError ||
        profile?.role !== "super_admin"
    ) {
        return {
            authorized: false,
            user,
        };
    }

    return {
        authorized: true,
        user,
    };
}

async function verifyProduct(
    supabase: ReturnType<typeof createAdminClient>,
    productId: string
) {
    const { data, error } = await supabase
        .from("products")
        .select("id, name, slug")
        .eq("id", productId)
        .single();

    if (error || !data) {
        return null;
    }

    return data;
}

function sanitizeFileName(fileName: string) {
    const extension =
        fileName
            .split(".")
            .pop()
            ?.toLowerCase()
            .replace(/[^a-z0-9]/g, "") || "jpg";

    const baseName =
        fileName
            .replace(/\.[^/.]+$/, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 60) || "product-image";

    return `${baseName}-${crypto.randomUUID()}.${extension}`;
}

function extractStoragePath(imageUrl: string) {
    const marker =
        `/storage/v1/object/public/${BUCKET}/`;

    const index = imageUrl.indexOf(marker);

    if (index === -1) {
        return null;
    }

    return decodeURIComponent(
        imageUrl.slice(index + marker.length)
    );
}

function jsonError(
    message: string,
    status = 400
) {
    return NextResponse.json(
        {
            error: message,
        },
        {
            status,
        }
    );
}

export async function POST(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id: productId } = await params;

        const auth = await requireSuperAdmin();

        if (!auth.authorized) {
            return jsonError(
                "Super Admin access is required.",
                403
            );
        }

        const supabase = createAdminClient();

        const product = await verifyProduct(
            supabase,
            productId
        );

        if (!product) {
            return jsonError(
                "Product could not be found.",
                404
            );
        }

        const formData = await request.formData();

        const file = formData.get("file");

        if (!(file instanceof File)) {
            return jsonError(
                "An image file is required."
            );
        }

        if (!ALLOWED_TYPES.has(file.type)) {
            return jsonError(
                "Only JPG, PNG, WEBP and AVIF images are supported."
            );
        }

        if (file.size <= 0) {
            return jsonError(
                "The uploaded image is empty."
            );
        }

        if (file.size > MAX_FILE_SIZE) {
            return jsonError(
                "Image size must be 8 MB or smaller."
            );
        }

        const requestedType = String(
            formData.get("imageType") ?? "secondary"
        ).toLowerCase();

        const imageType = ALLOWED_IMAGE_TYPES.has(
            requestedType
        )
            ? requestedType
            : "secondary";

        const altText =
            String(
                formData.get("altText") ?? ""
            ).trim() || product.name;

        const fileName = sanitizeFileName(
            file.name
        );

        const storagePath =
            `${productId}/${fileName}`;

        const fileBuffer = await file.arrayBuffer();

        const { error: uploadError } =
            await supabase.storage
                .from(BUCKET)
                .upload(
                    storagePath,
                    fileBuffer,
                    {
                        contentType: file.type,
                        cacheControl: "31536000",
                        upsert: false,
                    }
                );

        if (uploadError) {
            console.error(
                "Product image upload failed:",
                uploadError
            );

            return jsonError(
                "Unable to upload the product image.",
                500
            );
        }

        const {
            data: publicUrlData,
        } = supabase.storage
            .from(BUCKET)
            .getPublicUrl(storagePath);

        const imageUrl =
            publicUrlData.publicUrl;

        const { count } = await supabase
            .from("product_images")
            .select(
                "id",
                {
                    count: "exact",
                    head: true,
                }
            )
            .eq("product_id", productId);

        const sortOrder = count ?? 0;

        if (
            imageType === "primary"
        ) {
            await supabase
                .from("product_images")
                .update({
                    image_type: "secondary",
                })
                .eq("product_id", productId)
                .eq("image_type", "primary");
        }

        const { data: image, error: imageError } =
            await supabase
                .from("product_images")
                .insert({
                    product_id: productId,
                    variant_id: null,
                    image_url: imageUrl,
                    alt_text: altText,
                    image_type: imageType,
                    sort_order: sortOrder,
                })
                .select(
                    `
                    id,
                    product_id,
                    variant_id,
                    image_url,
                    alt_text,
                    image_type,
                    sort_order
                    `
                )
                .single();

        if (imageError || !image) {
            console.error(
                "Product image database insert failed:",
                imageError
            );

            await supabase.storage
                .from(BUCKET)
                .remove([storagePath]);

            return jsonError(
                "Image uploaded but could not be registered in the catalogue.",
                500
            );
        }

        return NextResponse.json({
            success: true,
            image,
        });
    } catch (error) {
        console.error(
            "Product media upload error:",
            error
        );

        return jsonError(
            "Unable to upload product media.",
            500
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id: productId } = await params;

        const auth = await requireSuperAdmin();

        if (!auth.authorized) {
            return jsonError(
                "Super Admin access is required.",
                403
            );
        }

        const supabase = createAdminClient();

        const product = await verifyProduct(
            supabase,
            productId
        );

        if (!product) {
            return jsonError(
                "Product could not be found.",
                404
            );
        }

        const body = await request.json();

        const imageId =
            typeof body.imageId === "string"
                ? body.imageId
                : "";

        if (!imageId) {
            return jsonError(
                "Image ID is required."
            );
        }

        const { data: currentImage, error: currentError } =
            await supabase
                .from("product_images")
                .select(
                    `
                    id,
                    product_id,
                    image_url,
                    alt_text,
                    image_type,
                    sort_order
                    `
                )
                .eq("id", imageId)
                .eq("product_id", productId)
                .single();

        if (
            currentError ||
            !currentImage
        ) {
            return jsonError(
                "Product image could not be found.",
                404
            );
        }

        const updates: Record<
            string,
            string | number | null
        > = {};

        if (
            typeof body.altText === "string"
        ) {
            updates.alt_text =
                body.altText.trim() ||
                product.name;
        }

        if (
            typeof body.imageType === "string"
        ) {
            const imageType =
                body.imageType.toLowerCase();

            if (
                !ALLOWED_IMAGE_TYPES.has(
                    imageType
                )
            ) {
                return jsonError(
                    "Invalid image type."
                );
            }

            updates.image_type =
                imageType;

            if (
                imageType === "primary"
            ) {
                await supabase
                    .from("product_images")
                    .update({
                        image_type:
                            "secondary",
                    })
                    .eq(
                        "product_id",
                        productId
                    )
                    .eq(
                        "image_type",
                        "primary"
                    )
                    .neq(
                        "id",
                        imageId
                    );
            }
        }

        if (
            Number.isInteger(
                body.sortOrder
            )
        ) {
            updates.sort_order =
                Number(body.sortOrder);
        }

        if (
            Object.keys(updates).length === 0
        ) {
            return NextResponse.json({
                success: true,
                image: currentImage,
            });
        }

        const { data: image, error } =
            await supabase
                .from("product_images")
                .update(updates)
                .eq("id", imageId)
                .eq(
                    "product_id",
                    productId
                )
                .select(
                    `
                    id,
                    product_id,
                    variant_id,
                    image_url,
                    alt_text,
                    image_type,
                    sort_order
                    `
                )
                .single();

        if (error || !image) {
            console.error(
                "Product image update failed:",
                error
            );

            return jsonError(
                "Unable to update product image.",
                500
            );
        }

        return NextResponse.json({
            success: true,
            image,
        });
    } catch (error) {
        console.error(
            "Product media update error:",
            error
        );

        return jsonError(
            "Unable to update product media.",
            500
        );
    }
}

export async function PUT(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id: productId } = await params;

        const auth = await requireSuperAdmin();

        if (!auth.authorized) {
            return jsonError(
                "Super Admin access is required.",
                403
            );
        }

        const supabase = createAdminClient();

        const product = await verifyProduct(
            supabase,
            productId
        );

        if (!product) {
            return jsonError(
                "Product could not be found.",
                404
            );
        }

        const body = await request.json();

        if (
            !Array.isArray(body.imageIds)
        ) {
            return jsonError(
                "imageIds must be an array."
            );
        }

        const imageIds =
            body.imageIds.filter(
                (id: unknown): id is string =>
                    typeof id === "string"
            );

        const { data: existingImages, error } =
            await supabase
                .from("product_images")
                .select("id")
                .eq("product_id", productId);

        if (error) {
            console.error(
                "Failed to verify image order:",
                error
            );

            return jsonError(
                "Unable to verify image order.",
                500
            );
        }

        const existingIds = new Set(
            (existingImages ?? []).map(
                (image) => image.id
            )
        );

        if (
            imageIds.length !==
            existingIds.size ||
            imageIds.some(
                (imageId: string) =>
                    !existingIds.has(imageId)
            )
        ) {
            return jsonError(
                "Image ordering contains invalid product images."
            );
        }

        for (
            let index = 0;
            index < imageIds.length;
            index += 1
        ) {
            const { error: updateError } =
                await supabase
                    .from("product_images")
                    .update({
                        sort_order: index,
                    })
                    .eq(
                        "id",
                        imageIds[index]
                    )
                    .eq(
                        "product_id",
                        productId
                    );

            if (updateError) {
                console.error(
                    "Failed to update image order:",
                    updateError
                );

                return jsonError(
                    "Unable to save image ordering.",
                    500
                );
            }
        }

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error(
            "Product media reorder error:",
            error
        );

        return jsonError(
            "Unable to reorder product media.",
            500
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id: productId } = await params;

        const auth = await requireSuperAdmin();

        if (!auth.authorized) {
            return jsonError(
                "Super Admin access is required.",
                403
            );
        }

        const supabase = createAdminClient();

        const product = await verifyProduct(
            supabase,
            productId
        );

        if (!product) {
            return jsonError(
                "Product could not be found.",
                404
            );
        }

        const body = await request.json();

        const imageId =
            typeof body.imageId === "string"
                ? body.imageId
                : "";

        if (!imageId) {
            return jsonError(
                "Image ID is required."
            );
        }

        const {
            data: image,
            error: imageError,
        } = await supabase
            .from("product_images")
            .select(
                `
                id,
                product_id,
                image_url
                `
            )
            .eq("id", imageId)
            .eq("product_id", productId)
            .single();

        if (
            imageError ||
            !image
        ) {
            return jsonError(
                "Product image could not be found.",
                404
            );
        }

        const storagePath =
            extractStoragePath(
                image.image_url
            );

        if (storagePath) {
            const {
                error: storageError,
            } = await supabase.storage
                .from(BUCKET)
                .remove([
                    storagePath,
                ]);

            if (storageError) {
                console.error(
                    "Storage image deletion failed:",
                    storageError
                );

                return jsonError(
                    "The image could not be removed from storage.",
                    500
                );
            }
        }

        const {
            error: deleteError,
        } = await supabase
            .from("product_images")
            .delete()
            .eq("id", imageId)
            .eq(
                "product_id",
                productId
            );

        if (deleteError) {
            console.error(
                "Product image row deletion failed:",
                deleteError
            );

            return jsonError(
                "The image file was removed, but the catalogue record could not be deleted.",
                500
            );
        }

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error(
            "Product media delete error:",
            error
        );

        return jsonError(
            "Unable to delete product media.",
            500
        );
    }
}