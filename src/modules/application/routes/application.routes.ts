import express from "express";
import { applyJobController } from "../controllers/applyjob.controller";
import { getMyApplicationsController } from "../controllers/getMyApplications.controller";
import { uploadResume } from "../../../middleware/cloudinaryUpload.middleware";
import { protect } from "../../../middleware/auth.middleware";

const router = express.Router();

router.post("/:jobId/apply", protect, uploadResume, applyJobController);
router.get("/me", protect, getMyApplicationsController);

export default router;
