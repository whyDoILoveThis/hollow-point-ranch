import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite-server";
import { Query } from "node-appwrite";

export async function GET() {
  try {
    const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_APPWRITE_BREEDS_COLLECTION_ID;

    if (!databaseId || !collectionId) {
      console.error("Missing env vars:", { databaseId, collectionId });
      return NextResponse.json([], { status: 500 });
    }

    const { databases } = createAdminClient();
    const result = await databases.listDocuments(databaseId, collectionId, [
      Query.orderAsc("order"),
      Query.limit(100),
    ]);
    return NextResponse.json(result.documents);
  } catch (error: unknown) {
    console.error("Error fetching breeds:", String(error));
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
    const collectionId = process.env.NEXT_PUBLIC_APPWRITE_BREEDS_COLLECTION_ID;

    if (!databaseId || !collectionId) {
      return NextResponse.json(
        { error: "Missing database configuration" },
        { status: 500 }
      );
    }

    const { databases } = createAdminClient();
    const body = await request.json();
    const { name, order } = body;

    const doc = await databases.createDocument(
      databaseId,
      collectionId,
      "unique()",
      { name, order: order ?? 0 }
    );
    return NextResponse.json(doc);
  } catch (error: unknown) {
    const msg = String(error);
    console.error("Error creating breed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
