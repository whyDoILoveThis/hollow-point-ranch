import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";
import { Query } from "node-appwrite";

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
const PHOTOS_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_COLLECTION_ID!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const breedId = searchParams.get("breedId");
    const { databases } = createAdminClient();

    const queries = [Query.orderAsc("order"), Query.limit(100)];
    if (breedId) {
      queries.push(Query.equal("breedId", breedId));
    }

    const result = await databases.listDocuments(
      DATABASE_ID,
      PHOTOS_COLLECTION_ID,
      queries
    );
    return NextResponse.json(result.documents);
  } catch (error) {
    console.error("Error fetching photos:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { databases } = createAdminClient();
    const body = await request.json();
    const { breedId, fileId, caption, order } = body;

    const doc = await databases.createDocument(
      DATABASE_ID,
      PHOTOS_COLLECTION_ID,
      "unique()",
      { breedId, fileId, caption: caption ?? "", order: order ?? 0 }
    );
    return NextResponse.json(doc);
  } catch (error) {
    console.error("Error creating photo:", error);
    return NextResponse.json(
      { error: "Failed to create photo" },
      { status: 500 }
    );
  }
}
