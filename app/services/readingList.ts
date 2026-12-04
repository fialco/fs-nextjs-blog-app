import { readingList } from "@/db/schema";
import { getCurrentUser } from "./session";
import { db } from "@/db";
import { and, eq } from "drizzle-orm";

export const addBlogToReadingList = async (blogId: number) => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Not logged in");
  }

  const listEntry = await db.query.readingList.findFirst({
    where: and(eq(readingList.blogId, blogId), eq(readingList.userId, user.id)),
  });

  console.log(listEntry, "skldfjklsdjkl");
  if (listEntry) {
    throw new Error("Blog already in reading list");
  }

  await db.insert(readingList).values({ userId: user.id, blogId });
};

export const getUsersReadingList = async (userId: number) => {
  return await db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  });
};
