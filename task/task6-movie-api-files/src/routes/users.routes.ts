import express from "express";
import {
  createUser,
  deleteUser,
  findUserById,
  getUsers,
  updateUser,
} from "../controllers/users.controller.js";
// TODO (Task 6): import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";
import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";

// Mounted on /api/users in app.ts
const router = express.Router();

// TODO (Task 6): every route of this file is ADMIN ONLY.
// Instead of repeating the middlewares on each line, you can protect the whole router once:
//   router.use(authenticate, hasRoles("admin"));
router.use(authenticate, hasRoles("admin"));
// GET /api/users -> 200 IUser[] | 401 | 403
router.get("/", getUsers);

// GET /api/users/:id -> 200 IUser | 400 | 401 | 403 | 404
router.get("/:id", findUserById);

// POST /api/users -> 201 IUser | 400 | 401 | 403 | 409
router.post("/", createUser);

// PUT /api/users/:id -> 200 IUser | 400 | 401 | 403 | 404 | 409
router.put("/:id", updateUser);

// DELETE /api/users/:id -> 200 IUser (the deleted user) | 400 | 401 | 403 | 404
router.delete("/:id", deleteUser);

export default router;
