import { Router } from "express";
import { getAdminDashboardStats } from "../controllers/adminDashboardStats.controller";
import { getMonthlyUserSignups } from "../controllers/adminDashboardUserSignups .controller";
import { getEmployerPostedJobsStats } from "../controllers/employerPostedJobsStats.controller";
import { getMonthlyJobApplicationsStats } from "../controllers/monthlyJobApplicationsStats.controller";
import { getLoggedInUserStats } from "../controllers/userStats.controller";
import { getAdminDashboardTotals } from "../controllers/AdminDashboardTotals.controller";

import { protect } from "../../../middleware/auth.middleware";
import { authorizeRoles } from "../../../middleware/authorize.middleware";

const router = Router();

router.get("/admin", protect, authorizeRoles("admin"), getAdminDashboardStats);

router.get(
  "/admin/monthly-signups",
  protect,
  authorizeRoles("admin"),
  getMonthlyUserSignups
);

router.get(
  "/employer/posted-jobs-stats",
  protect,
  authorizeRoles("employer"),
  getEmployerPostedJobsStats
);

router.get("/monthly-job-applications-stats", getMonthlyJobApplicationsStats);

router.get("/logged-in-user-stats", protect, getLoggedInUserStats);

router.get("/totals", protect, getAdminDashboardTotals);

export default router;
