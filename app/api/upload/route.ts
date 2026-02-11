import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";
import { ID } from "node-appwrite";

const PHOTOS_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_BUCKET_ID!;

export async function POST(request: Request) {
  try {
    const { storage } = createAdminClient();
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const uploaded = await storage.createFile(
      PHOTOS_BUCKET_ID,
      ID.unique(),
      file
    );

    return NextResponse.json({ fileId: uploaded.$id });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
