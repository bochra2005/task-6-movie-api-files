// ============================================================================
//  TASK 6 - STEP 5 : the auth controller (HTTP layer)
// ============================================================================
//
// A controller only does 3 things: read req -> call the service -> send res.
// No bcrypt, no jwt, no database here: that is the job of the service / utils.

import { type Request, type Response } from "express";
import { loginUser, registerUser } from "../services/auth.service.js";
import { getUserById } from "../services/user.service.js";
import { loginSchema, registerSchema } from "../utils/validation.js";

/**
 * POST /api/auth/register  (public)
 * Body: { name, email, password }
 * -> 201 { message: "User registered.", data: { user, token } } | 400 | 409
 *
 * TODO:
 *   1. Validate req.body with registerSchema (complete it in utils/validation.ts).
 *      On error -> 400 { message: "Validation error.", errors: [...] }
 *      (copy the pattern of createUser in users.controller.ts)
 *   2. const { user, token } = await registerUser(value)
 *   3. res.status(201).json({ message: "User registered.", data: { user, token } })
 *
 * 💡 No try/catch needed: Express 5 forwards the errors thrown by an async
 *    controller (e.g. HttpError 409) to the errorHandler automatically.
 */
export const register = async (req: Request, res: Response) => {
  const {error , value} = registerSchema.validate(req.body)
  if (error) {
    res.status(400).json({ message: "Validation error.", errors: error })
  }
  const { user, token } = await registerUser(value)
  res.status(201).json({ message: "User registered.", data: { user, token } })
  
};

/**
 * POST /api/auth/login  (public)
 * Body: { email, password }
 * -> 200 { message: "Logged in.", data: { user, token } } | 400 | 401
 *
 * TODO: same 3 steps as register, with loginSchema and loginUser(). Status 200.
 */
export const login = async (req: Request, res: Response) => {
  const {error , value} = loginSchema.validate(req.body)
  if (error) {
    res.status(400).json({ message: "Validation error.", errors: error })
  }
  const { user, token } = await loginUser(value)
  res.status(201).json({ message: "Logged in.", data: { user, token } })

};

/**
 * GET /api/auth/me  (any logged-in user)
 * Header: Authorization: Bearer <token>
 * -> 200 { message: "Current user.", data: user } | 401 | 404
 *
 * TODO:
 *   1. This route is protected by `authenticate`, so req.user is set: { id, role }
 *   2. const user = await getUserById(req.user!.id)
 *      (the "!" tells TypeScript: "trust me, authenticate already set it")
 *   3. If no user (deleted account) -> 404, else 200 with the user
 */
export const me = async (req: Request, res: Response) => {
  const user = await getUserById(req.user!.id)
  if (!user){
    res.status(404).json({message:"User not found"})
  }
  res.status(200).json({data:user})
};

