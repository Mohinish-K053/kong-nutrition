"use client";

import { ChangeEvent, useRef, useState } from "react";
import { Camera, Loader2, UserRound, X } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

interface ProfileAvatarProps {
  userId: string;
  initialImageUrl?: string | null;
  fullName: string;
}

export function ProfileAvatar({
  userId,
  initialImageUrl,
  fullName,
}: ProfileAvatarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState(initialImageUrl || "");
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const initials =
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "K";

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setErrorMessage("");

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Profile pictures must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setIsUploading(true);

    try {
      const supabase = createClient();

      const extension =
        file.name.split(".").pop()?.toLowerCase() || "jpg";

      const filePath = `${userId}/avatar-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("profile-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        throw uploadError;
      }

      const {
        data: { publicUrl },
      } = supabase.storage
        .from("profile-images")
        .getPublicUrl(filePath);

      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          profile_image_url: publicUrl,
        })
        .eq("id", userId);

      if (profileError) {
        throw profileError;
      }

      setImageUrl(publicUrl);
    } catch (error) {
      console.error("Profile image upload error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not upload your profile picture."
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function handleRemove() {
    if (!imageUrl) {
      return;
    }

    setIsUploading(true);
    setErrorMessage("");

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from("profiles")
        .update({
          profile_image_url: null,
        })
        .eq("id", userId);

      if (error) {
        throw error;
      }

      setImageUrl("");
    } catch (error) {
      console.error("Profile image removal error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not remove your profile picture."
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-[32px] border border-white/15 bg-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.18)] sm:h-32 sm:w-32">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${fullName} profile`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[var(--kong-copper)] font-[var(--font-display)] text-4xl font-bold text-[var(--kong-plum)]">
              {initials}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          aria-label="Change profile picture"
          className="absolute -bottom-2 -right-2 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[var(--kong-plum)] bg-[var(--kong-copper)] text-[var(--kong-plum)] shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[var(--kong-copper-light)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isUploading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Camera size={18} />
          )}
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-copper-light)] transition-colors hover:text-white disabled:opacity-60"
        >
          {isUploading
            ? "Uploading..."
            : imageUrl
              ? "Change Photo"
              : "Add Profile Photo"}
        </button>

        {imageUrl && !isUploading && (
          <>
            <span className="text-white/20">•</span>

            <button
              type="button"
              onClick={handleRemove}
              className="inline-flex items-center gap-1 text-xs font-semibold text-white/45 transition-colors hover:text-white"
            >
              <X size={13} />
              Remove
            </button>
          </>
        )}
      </div>

      {errorMessage && (
        <p className="mt-3 max-w-xs text-center text-xs leading-5 text-[var(--kong-copper-light)]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}