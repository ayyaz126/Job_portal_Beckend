import { Router } from "express";
import { approveJobController } from "../controllers/approveJob.controller";
import { getUnapprovedJobsController } from "../controllers/getUnapprovedJobs.controller";
import { getAllUsersController } from "../controllers/userAdmin.controller";
import { deleteUserByIdController } from "../controllers/deleteUserAdmin.controller";
import { updateUserRoleController } from "../controllers/updateUserRole.controller";
import { getApprovedJobsController } from "../controllers/getApprovedJobs.controller";
import { protect } from "../../../middleware/auth.middleware";
import { authorizeRoles } from "../../../middleware/authorize.middleware";

const router = Router();

router.patch(
  "/approve/:jobId",
  protect,
  authorizeRoles("admin"),
  approveJobController
);
router.get(
  "/unapproved-jobs",
  protect,
  authorizeRoles("admin"),
  getUnapprovedJobsController
);
router.get("/users", 
protect, 
authorizeRoles("admin"),
 getAllUsersController);

router.patch(
  "/users/:id/role",
  protect,
  authorizeRoles("admin"),
  updateUserRoleController
);

router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  deleteUserByIdController
);

router.get(
  "/approved-jobs",
  protect,
  authorizeRoles("admin"),
  getApprovedJobsController
);

export default router;
