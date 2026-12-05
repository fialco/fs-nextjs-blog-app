import { NextRequest, NextResponse } from "next/server";
import { addUser } from "@/app/services/users";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { users } from "@/db/schema";

export const POST = async (req: NextRequest) => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  const body = await req.json();
  const { username, name, password } = body;

  const existingUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "User with this username already exists" },
      { status: 400 },
    );
  }

  if (!username || username.length < 4) {
    return NextResponse.json(
      { error: "Username must be at least 4 characters" },
      { status: 400 },
    );
  }

  if (!name) {
    return NextResponse.json(
      { error: "Name must not be empty" },
      { status: 400 },
    );
  }

  if (!password || password.length < 4) {
    return NextResponse.json(
      { error: "Password must be at least 4 characters" },
      { status: 400 },
    );
  }

  await addUser(username, name, password);

  return NextResponse.json({ success: true }, { status: 201 });
};
