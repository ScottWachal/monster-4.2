import { Router } from "express";
import { monsterController } from "../controllers/monsterController";
import {
  validateMonsterBody,
  validateMonsterId
} from "../validations/monsterValidation";
import { requireUser } from "../middleware/requireUser";
import { requireAdmin } from "../middleware/requireAdmin";

export const monsterRoutes = Router();

monsterRoutes.get(
  "/",
  monsterController.getAll
);

// This had to be placed before the /:id route because otherwise it would be treated as an id
monsterRoutes.get(
  "/mine",
  requireUser,
  monsterController.getMine
);

monsterRoutes.get(
  "/:id",
  validateMonsterId,
  monsterController.getById
);

monsterRoutes.post(
  "/",
  requireUser,
  validateMonsterBody,
  monsterController.add
);

monsterRoutes.delete(
  "/:id", 
  requireAdmin,
  validateMonsterId,
  monsterController.remove
);