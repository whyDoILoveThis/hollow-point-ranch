"use client";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function AdminDashboard() {
  const { userId } = useAuth();
  return (
    <div>
      <p className="text-amber-300 bg-neutral-800 w-fit p-4 rounded-full">
        <span className="text-orange-400 font-bold">userId:</span> {userId}
      </p>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
        CMS Dashboard
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link
          href="/admin/breeds"
          className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-3">🏷️</div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Breeds / Tabs
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Add, edit, or remove breed tabs that organize your photos.
          </p>
        </Link>
        <Link
          href="/admin/photos"
          className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-3">📸</div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Photos
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Upload and manage photos for each breed category.
          </p>
        </Link>
        <Link
          href="/admin/content"
          className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-3">📝</div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Sidebar Text
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Edit the sidebar content with rich text formatting.
          </p>
        </Link>
      </div>
    </div>
  );
}
