import { eq } from "drizzle-orm";
import { getCurrentUser } from "./session";
import { db } from "@/db";
import { blogs } from "@/db/schema";

export const getBlogs = async () => {
  return db.query.blogs.findMany();
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({ where: eq(blogs.id, id) });
};

export const getBlogWithUsersReadingListEntry = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
    with: { readingList: true },
  });
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Not logged in");
  }

  return await db
    .insert(blogs)
    .values({ title, author, url, userId: user.id })
    .returning();
};

export const incrementLikes = async (id: number) => {
  const blog = await getBlogById(id);

  if (blog) {
    await db.update(blogs).set({ likes: ++blog.likes }).where(eq(blogs.id, id));
  }
};
