"use server";

import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { unauthorized } from "next/navigation";
import { markBlogAsRead } from "../services/readingList";

export const generateToken = async (formData: FormData) => {
  const session = await auth();
  if (!session) {
    unauthorized();
  }

  const username = formData.get("username") as string;

  const token = crypto.randomUUID();

  await db
    .update(users)
    .set({ token: token })
    .where(eq(users.username, username));

  revalidatePath("/me");
};

export const markBlogRead = async (formData: FormData) => {
  const session = await auth();
  if (!session) {
    unauthorized();
  }
  const blogId = Number(formData.get("blogId"));

  await markBlogAsRead(blogId);
  revalidatePath(`/me`);
};
