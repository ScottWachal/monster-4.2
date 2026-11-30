import { Router } from "express";
import { monsterController } from "../controllers/monsterController";
import {
  validateMonsterBody,
  validateMonsterId
} from "../validations/monsterValidation";
import { requireUser } from "../middleware/requireUser";

export const monsterRoutes = Router();

monsterRoutes.get(
  "/",
  monsterController.getAll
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
  requireUser,
  validateMonsterId,
  monsterController.remove
);