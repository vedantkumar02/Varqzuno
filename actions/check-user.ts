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

  const create = await prisma.user.create({
    data: {
      clerkId: checkUser.id,
      email: checkUser.emailAddresses[0].emailAddress,
      name: `${checkUser.firstName} ${checkUser.lastName}`.trim() || "",
      imageUrl: checkUser.imageUrl,
    },
  });

  return create;
}
