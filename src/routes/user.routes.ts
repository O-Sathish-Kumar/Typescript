import { Router } from "express";
import { register, login, profile } from "../controllers/user.controller";
import { upload } from "../middleware/upload";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/register", upload.single("avatar"), register);
router.post("/login", login);
router.get("/profile", authMiddleware, profile);

export default router;
