import { monsterRepository } from "../repositories/monsterRepository";
import type { CreateMonsterInput } from "../types/Monster";
import { userRepository } from "../repositories/userRepository";

export const monsterService = {
async getAll() {
    return monsterRepository.getAll();
  },

async getById(id: number) {
    return monsterRepository.getById(id);
  },

async add(
    input: CreateMonsterInput, userId: string ) {
    const user = await userRepository.findOrCreate(userId);

    return monsterRepository.add(
      input,
      user.id
    );
  },

async remove(id: number) {
    return monsterRepository.remove(id);
  },
  
async getByCreator(userId: string) {
  return monsterRepository.getByCreator(userId);
}

};