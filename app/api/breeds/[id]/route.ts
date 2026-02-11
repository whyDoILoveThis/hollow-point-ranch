import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const BREEDS_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_BREEDS_COLLECTION_ID!;

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { databases } = createAdminClient();
    const body = await request.json();
    const doc = await databases.updateDocument(
      DATABASE_ID,
      BREEDS_COLLECTION_ID,
      id,
      body
    );
    return NextResponse.json(doc);
  } catch (error) {
    console.error("Error updating breed:", error);
    return NextResponse.json(
      { error: "Failed to update breed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { databases } = createAdminClient();
    await databases.deleteDocument(DATABASE_ID, BREEDS_COLLECTION_ID, id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting breed:", error);
    return NextResponse.json(
      { error: "Failed to delete breed" },
      { status: 500 }
    );
  }
}
