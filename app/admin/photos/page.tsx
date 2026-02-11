"use client";

import { useEffect, useState, useRef } from "react";
import { Trash2, Upload, ImagePlus } from "lucide-react";
import { getPhotoPreviewUrl } from "@/lib/utils";
import type { Breed, Photo } from "@/lib/types";

export default function PhotosAdmin() {
  const [breeds, setBreeds] = useState<Breed[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedBreed, setSelectedBreed] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchBreeds();
  }, []);

  useEffect(() => {
    if (selectedBreed) {
      fetchPhotos(selectedBreed);
    }
  }, [selectedBreed]);

  async function fetchBreeds() {
    try {
      const res = await fetch("/api/breeds");
      const data = await res.json();
      const list = Array.isArray(data) ? data : [];
      setBreeds(list);
      if (list.length > 0) {
        setSelectedBreed(data[0].$id);
      }
    } catch (error) {
      console.error("Error fetching breeds:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchPhotos(breedId: string) {
    try {
      const res = await fetch(`/api/photos?breedId=${breedId}`);
      const data = await res.json();
      setPhotos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching photos:", error);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0 || !selectedBreed) return;

    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Upload file to storage
        const formData = new FormData();
        formData.append("file", file);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const { fileId } = await uploadRes.json();

        // Create photo document
        const photoRes = await fetch("/api/photos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            breedId: selectedBreed,
            fileId,
            caption: "",
            order: photos.length + i,
          }),
        });
        const photo = await photoRes.json();
        setPhotos((prev) => [...prev, photo]);
      }
    } catch (error) {
      console.error("Error uploading:", error);
      alert("Error uploading photo. Please try again.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  async function deletePhoto(id: string) {
    if (!confirm("Delete this photo?")) return;
    try {
      await fetch(`/api/photos/${id}`, { method: "DELETE" });
      setPhotos(photos.filter((p) => p.$id !== id));
    } catch (error) {
      console.error("Error deleting photo:", error);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600" />
      </div>
    );
  }

  if (breeds.length === 0) {
    return (
      <div className="text-center py-20">
        <ImagePlus className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
          No breeds yet
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Create breed tabs first before uploading photos.
        </p>
        <a
          href="/admin/breeds"
          className="inline-block mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
        >
          Go to Breeds
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
        Manage Photos
      </h1>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
        Select a breed tab, then upload or remove photos.
      </p>

      {/* Breed Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {breeds.map((breed) => (
          <button
            key={breed.$id}
            onClick={() => setSelectedBreed(breed.$id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedBreed === breed.$id
                ? "bg-amber-600 text-white"
                : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-600"
            }`}
          >
            {breed.name}
          </button>
        ))}
      </div>

      {/* Upload Area */}
      <div className="mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          className="hidden"
          id="photo-upload"
        />
        <label
          htmlFor="photo-upload"
          className={`flex items-center justify-center gap-3 px-6 py-8 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
            uploading
              ? "border-amber-300 bg-amber-50 dark:bg-amber-900/20"
              : "border-zinc-300 dark:border-zinc-600 hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-900/10"
          }`}
        >
          {uploading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-amber-600" />
              <span className="text-sm text-amber-700 dark:text-amber-400 font-medium">
                Uploading...
              </span>
            </>
          ) : (
            <>
              <Upload className="w-5 h-5 text-zinc-400" />
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                Click to upload photos (or drag & drop). Supports multiple
                files.
              </span>
            </>
          )}
        </label>
      </div>

      {/* Photo Grid */}
      {photos.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
          <ImagePlus className="w-10 h-10 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            No photos in this category yet. Upload some above!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.$id}
              className="group relative aspect-square overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
            >
              <img
                src={getPhotoPreviewUrl(photo.fileId)}
                alt={photo.caption || "Photo"}
                className="absolute inset-0 w-full h-full object-contain"
                loading="lazy"
              />
              <button
                onClick={() => deletePhoto(photo.$id)}
                className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                title="Delete photo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
