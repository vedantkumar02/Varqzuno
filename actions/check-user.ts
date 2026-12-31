"use server";

import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function checkUser() {
  const checkUser = await currentUser();
  if (!checkUser) return null;

  const existing = await prisma.user.findUnique({
    where: { clerkId: checkUser.id },
  });

  if (existing) return existing;
}
