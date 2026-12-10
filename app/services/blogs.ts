import { eq } from "drizzle-orm";
import { getCurrentUser } from "./session";
import { db } from "@/db";
import { blogs, readingList } from "@/db/schema";

export const getBlogs = async () => {
  return db.query.blogs.findMany();
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({ where: eq(blogs.id, id) });
};

export const getBlogWithUsersReadingListEntry = async (id: number) => {
  const user = await getCurrentUser();
  if (!user) {
    // Hacky solution to always return an empty readingList for not logged in users to keep consistent typing for blog
    return db.query.blogs.findFirst({
      where: eq(blogs.id, id),
      with: { readingList: { where: eq(readingList.userId, -1) } },
    });
  }

  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
    with: { readingList: { where: eq(readingList.userId, user.id) } },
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
