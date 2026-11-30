import type { Request, Response } from "express";
import type { CreateMonsterInput } from "../types/Monster";
import { monsterService } from "../services/monsterService";
import { getAuth } from "@clerk/express";

export const monsterController = {
  async getAll(_req: Request, res: Response) {
    const monsters = await monsterService.getAll();
    res.json(monsters);
  },

  async getById(req: Request, res: Response) {
    const monster = await monsterService.getById(
      Number(req.params.id)
    );

    if (!monster) {
      res.status(404).json({ error: "Monster not found" });
      return;
    }

    res.json(monster);
  },

  async add(req: Request, res: Response) {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        error: "You must be logged in."
      });
      return;
    }

    const monster = await monsterService.add(req.body as CreateMonsterInput, userId );

    res.status(201).json(monster);
  },

  async remove(req: Request, res: Response) {
    const removed = await monsterService.remove(
      Number(req.params.id)
    );

    if (!removed) {
      res.status(404).json({ error: "Monster not found" });
      return;
    }

    res.sendStatus(204);
  },

  async getMine(req: Request, res: Response) {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        error: "You must be logged in."
      });
      return;
    }

    const monsters = await monsterService.getByCreator(userId);

    // The cache-control header is set to private and no-store to ensure that the response is not cached by any intermediate caches or the browser. 
    // This is important for sensitive data, such as user-specific information, to prevent unauthorized access or stale data being served.
    res.setHeader("Cache-Control", "private, no-store");
    res.json(monsters);
  }
};