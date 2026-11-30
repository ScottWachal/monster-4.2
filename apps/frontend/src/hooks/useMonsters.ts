import { useEffect, useState } from "react";
import { monsterService } from "../services/monsterService";
import type {
  CreateMonsterInput,
  Monster,
} from "../types/Monster";
import { useAuth } from "@clerk/react";

export function useMonsters(mine = false) {
  const { getToken } = useAuth();
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadMonsters() {
      setLoading(true);
      setError(null);

      try {
        let result: Monster[];

        if (mine) {
          const token = await getToken();

          if (!token) {
            throw new Error("You must be logged in.");
          }

          result =
            await monsterService.getMyMonsters(token);
        } else {
          result =
            await monsterService.getMonsters();
        }

        if (!ignore) {
          setMonsters(result);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load monsters.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMonsters();

    return () => {
      ignore = true;
    };
  }, [mine, getToken]);

  async function addMonster(
    input: CreateMonsterInput,
  ): Promise<boolean> {
    setError(null);

    try {
      const token = await getToken();
      if (!token) {
        throw new Error("You must be logged in.");
      }
      const monster =
        await monsterService.addMonster(input, token);

      setMonsters((current) => [
        ...current,
        monster,
      ]);

      return true;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to add monster.",
      );

      return false;
    }
  }

  async function removeMonster(
    id: number,
  ): Promise<boolean> {
    setError(null);

    try {
      const token = await getToken();
      if (!token) {
        throw new Error("You must be logged in.");
      }
      await monsterService.removeMonster(id, token);

      setMonsters((current) =>
        current.filter(
          (monster) => monster.id !== id,
        ),
      );

      return true;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to remove monster.",
      );

      return false;
    }
  }

  return {
    monsters,
    loading,
    error,
    addMonster,
    removeMonster,
  };
}