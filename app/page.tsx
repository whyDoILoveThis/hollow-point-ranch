import Link from "next/link";
import { createAdminClient } from "@/lib/appwrite-server";
import { Query } from "node-appwrite";
import PhotoGrid from "@/components/PhotoGrid";
import Sidebar from "@/components/Sidebar";
import Logo from "@/components/Logo";
import type { Breed, Photo, SiteContent } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getBreeds(): Promise<Breed[]> {
  try {
    const { databases } = createAdminClient();
    const result = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_BREEDS_COLLECTION_ID!,
      [Query.orderAsc("order"), Query.limit(100)],
    );
    return result.documents.map((doc) => ({
      $id: doc.$id,
      name: doc.name,
      order: doc.order,
    })) as Breed[];
  } catch {
    return [];
  }
}

async function getPhotos(): Promise<Photo[]> {
  try {
    const { databases } = createAdminClient();
    const result = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_COLLECTION_ID!,
      [Query.orderAsc("order"), Query.limit(500)],
    );
    return result.documents.map((doc) => ({
      $id: doc.$id,
      breedId: doc.breedId,
      fileId: doc.fileId,
      caption: doc.caption,
      order: doc.order,
    })) as Photo[];
  } catch {
    return [];
  }
}

async function getSidebarContent(): Promise<string> {
  try {
    const { databases } = createAdminClient();
    const result = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      process.env.NEXT_PUBLIC_APPWRITE_CONTENT_COLLECTION_ID!,
      [Query.equal("key", "sidebar"), Query.limit(1)],
    );
    if (result.documents.length > 0) {
      return (result.documents[0] as unknown as SiteContent).value;
    }
    return "";
  } catch {
    return "";
  }
}

export default async function Home() {
  const [breeds, photos, sidebarContent] = await Promise.all([
    getBreeds(),
    getPhotos(),
    getSidebarContent(),
  ]);

  return (
    <div className="min-h-screen bg-zinc-50 bg-[url('/backdrop.jpg')] bg-cover bg-center bg-fixed">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-[6px] border-b border-zinc-200/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center gap-3">
              <Logo size={80} color="black" />
            </div>
            <Link
              href="/admin"
              className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - on desktop it's a column on the side */}
          <Sidebar content={sidebarContent} />

          {/* Main area with tabs and photos */}
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-zinc-900 mb-2 mt-5 bg-white/10 backdrop-blur-[6px] w-fit px-3 py-1 rounded-full">
              Our Animals
            </h2>
            <PhotoGrid breeds={breeds} photos={photos} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/30 bg-white/10 backdrop-blur-[6px] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-zinc-400">
            © {new Date().getFullYear()} Hollow Point Ranch. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
