import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";
import { Query } from "node-appwrite";

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const CONTENT_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_CONTENT_COLLECTION_ID!;

export async function GET() {
  try {
    const { databases } = createAdminClient();
    const result = await databases.listDocuments(
      DATABASE_ID,
      CONTENT_COLLECTION_ID,
      [Query.equal("key", "sidebar"), Query.limit(1)]
    );
    if (result.documents.length > 0) {
      return NextResponse.json(result.documents[0]);
    }
    return NextResponse.json({ key: "sidebar", value: "" });
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { databases } = createAdminClient();
    const body = await request.json();
    const { value } = body;

    // Check if a sidebar doc already exists
    const existing = await databases.listDocuments(
      DATABASE_ID,
      CONTENT_COLLECTION_ID,
      [Query.equal("key", "sidebar"), Query.limit(1)]
    );

    let doc;
    if (existing.documents.length > 0) {
      doc = await databases.updateDocument(
        DATABASE_ID,
        CONTENT_COLLECTION_ID,
        existing.documents[0].$id,
        { value }
      );
    } else {
      doc = await databases.createDocument(
        DATABASE_ID,
        CONTENT_COLLECTION_ID,
        "unique()",
        { key: "sidebar", value }
      );
    }

    return NextResponse.json(doc);
  } catch (error) {
    console.error("Error updating content:", error);
    return NextResponse.json(
      { error: "Failed to update content" },
      { status: 500 }
    );
  }
}
