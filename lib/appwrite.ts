import { Client, Databases, Storage } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

export const databases = new Databases(client);
export const storage = new Storage(client);
export { client };

// Appwrite IDs — set these in .env.local
export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!;
export const BREEDS_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_BREEDS_COLLECTION_ID!;
export const PHOTOS_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_COLLECTION_ID!;
export const CONTENT_COLLECTION_ID =
  process.env.NEXT_PUBLIC_APPWRITE_CONTENT_COLLECTION_ID!;
export const PHOTOS_BUCKET_ID =
  process.env.NEXT_PUBLIC_APPWRITE_PHOTOS_BUCKET_ID!;
