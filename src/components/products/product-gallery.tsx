"use client";

import { useState } from "react";

interface ProductImage {
  id: string;
  image_url: string;
  alt_text: string | null;
}

interface ProductGalleryProps {
  productName: string;
  images: ProductImage[];
}

export function ProductGallery({
  productName,
  images,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const selectedImage = images[selectedIndex];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden border border-white/10 bg-zinc-900">
        {selectedImage?.image_url ? (
          <img
            src={selectedImage.image_url}
            alt={
              selectedImage.alt_text ?? productName
            }
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br min-w-0 from-zinc-800 to-black">
            <span className="text-5xl font-black tracking-tight text-white/10 sm:text-7xl">
              KONG
            </span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.slice(0, 8).map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`aspect-square overflow-hidden border transition ${
                selectedIndex === index
                  ? "border-red-500"
                  : "border-white/10 hover:border-white/30"
              }`}
              aria-label={`View product image ${index + 1}`}
            >
              <img
                src={image.image_url}
                alt={
                  image.alt_text ?? productName
                }
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}