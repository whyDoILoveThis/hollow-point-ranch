import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";

const PHOTOS_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_BUCKET_ID!;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await params;
    const { storage } = createAdminClient();

    const fileBuffer = await storage.getFileView(PHOTOS_BUCKET_ID, fileId);

    return new NextResponse(fileBuffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error serving image:", String(error));
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
