import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";

const PHOTOS_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_BUCKET_ID!;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await params;
    const { searchParams } = new URL(request.url);
    const width = Number(searchParams.get("w")) || 400;
    const height = Number(searchParams.get("h")) || 400;
    const { storage } = createAdminClient();

    const fileBuffer = await storage.getFilePreview(
      PHOTOS_BUCKET_ID,
      fileId,
      width,
      height
    );

    return new NextResponse(fileBuffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error serving preview:", String(error));
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
