import express from "express";
import { registerUser } from "../controllers/register.controller";
import { loginUser } from "../controllers/login.controller";
import { handleRefreshToken } from "../controllers/refresh.controller";
import { logoutUser } from "../controllers/logout.controller";
import { apiLimiter } from "../../../middleware/rateLimit.middleware";
import { protect } from "../../../middleware/auth.middleware";
import { authorizeRoles } from "../../../middleware/authorize.middleware";
import { forgotPassword } from "../controllers/forgotPassword.controller";
import { resetPassword } from "../controllers/resetPassword.controller";

const router = express.Router();

router.post("/register", apiLimiter, registerUser);
router.post("/login", apiLimiter, loginUser);
router.get("/refresh", apiLimiter, handleRefreshToken);
router.post("/logout", apiLimiter, logoutUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

router.get("/me", protect, (req, res) => {
  const user = (req as any).user;
  res.json({ message: "Protected route", user });
});

router.get("/admin-only", protect, authorizeRoles("admin"), (req, res) => {
  const user = (req as any).user;
  res.json({ message: "Welcome Admin!", user });
});

export default router;
