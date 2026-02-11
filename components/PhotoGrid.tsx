"use client";

import { useState } from "react";
import { getPhotoPreviewUrl, getPhotoUrl } from "@/lib/utils";
import type { Breed, Photo } from "@/lib/types";

interface PhotoGridProps {
  breeds: Breed[];
  photos: Photo[];
}

export default function PhotoGrid({ breeds, photos }: PhotoGridProps) {
  const [activeTab, setActiveTab] = useState<string>(breeds[0]?.$id ?? "");
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);

  const filteredPhotos = photos.filter((p) => p.breedId === activeTab);

  if (breeds.length === 0) {
    return (
      <div className="text-center py-20 text-zinc-500">
        <p className="text-lg">No breeds added yet.</p>
        <p className="text-sm mt-2">Check back soon!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Tabs */}
      <div className="bg-white/10 backdrop-blur-[6px] rounded-full overflow-hidden border border-zinc-500/40 mb-6 px-2">
        <nav
          className="flex gap-1 overflow-x-auto pb-px px-3"
          aria-label="Breeds"
        >
          {breeds.map((breed) => (
            <button
              key={breed.$id}
              onClick={() => setActiveTab(breed.$id)}
              className={`whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === breed.$id
                  ? "border-amber-600 text-amber-700"
                  : "border-transparent text-zinc-500 hover:text-zinc-700 hover:border-zinc-300"
              }`}
            >
              {breed.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Photo Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-16 text-zinc-500 bg-white/10 backdrop-blur-[6px] rounded-xl border border-zinc-200/30">
          <p>No photos in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <button
              key={photo.$id}
              onClick={() => setLightboxPhoto(photo)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-white/10 backdrop-blur-[6px] cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all"
            >
              <img
                src={getPhotoPreviewUrl(photo.fileId)}
                alt={photo.caption || "Ranch photo"}
                className="absolute inset-0 w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              {photo.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm truncate">{photo.caption}</p>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img
              src={getPhotoUrl(lightboxPhoto.fileId)}
              alt={lightboxPhoto.caption || "Ranch photo"}
              className="max-w-full max-h-full object-contain"
            />
            {lightboxPhoto.caption && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg text-sm">
                {lightboxPhoto.caption}
              </div>
            )}
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 flex items-center justify-center text-xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
