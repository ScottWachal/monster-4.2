import { prisma } from "../db/prisma";

export const userRepository = {
  findOrCreate(id: string) {
    return prisma.user.upsert({
      where: { id },

      update: {},

      create: { id }
    });
  }
};