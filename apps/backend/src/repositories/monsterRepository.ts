import { prisma } from "../db/prisma";
import type {
  Monster,
  CreateMonsterInput
} from "../types/Monster";

export const monsterRepository = {
  async getAll(): Promise<Monster[]> {
      return prisma.monster.findMany({
        orderBy: { id: "asc" }
      });
    },

  async getById(id: number): Promise<Monster | null> {
      return prisma.monster.findUnique({
        where: { id }
      });
    },

  async add(input: CreateMonsterInput, userId: string): Promise<Monster> {
    return prisma.monster.create({
      data: {
        ...input,
        createdBy: { connect: { id: userId } }
      }
    });
  },

  async remove(id: number): Promise<boolean> {
    const result = await prisma.monster.deleteMany({
      where: { id }
    });

    return result.count > 0;
  },

  async getByCreator(userId: string): Promise<Monster[]> {
    return prisma.monster.findMany({
      where: {  createdById: userId },
      orderBy: { id: "asc" }
    });
  }
};

