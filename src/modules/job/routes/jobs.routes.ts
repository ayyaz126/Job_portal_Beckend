import express from "express";
import { createJobController } from "../controllers/createJob.controller";
import { protect } from "../../../middleware/auth.middleware";
import { authorizeRoles } from "../../../middleware/authorize.middleware";
import { getMyJobsController } from "../controllers/getMyJobs.controller";
import { getSingleJobController } from "../controllers/getSingleJob.controller";
import { updateJobController } from "../controllers/updateJob.controller";
import { deleteJobController } from "../controllers/deleteJob.controller";
import { getJobsController } from "../controllers/getJobs.controller";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createJobController);
router.get("/me", protect, getMyJobsController);
router.get("/:id", getSingleJobController);
router.patch("/:id", protect, updateJobController);
router.delete("/:id", protect, deleteJobController);
router.get("/", getJobsController);

export default router;
