import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const PHOTOS_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_COLLECTION_ID!;
const PHOTOS_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_BUCKET_ID!;

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { databases, storage } = createAdminClient();

    // Get the photo document to find the fileId
    const doc = await databases.getDocument(
      DATABASE_ID,
      PHOTOS_COLLECTION_ID,
      id
    );

    // Delete from storage
    try {
      await storage.deleteFile(PHOTOS_BUCKET_ID, doc.fileId);
    } catch {
      console.warn("File not found in storage, continuing with doc delete");
    }

    // Delete the document
    await databases.deleteDocument(DATABASE_ID, PHOTOS_COLLECTION_ID, id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting photo:", error);
    return NextResponse.json(
      { error: "Failed to delete photo" },
      { status: 500 }
    );
  }
}
