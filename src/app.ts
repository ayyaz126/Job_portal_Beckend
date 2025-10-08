import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import authRoutes from "./modules/auth/routes/auth.routes";
import jobRoutes from "./modules/job/routes/jobs.routes";
import applicationRoutes from "./modules/application/routes/application.routes";
import adminRoutes from "./modules/admin/routes/admin.routes";
import dashboardRoutes from "./modules/dashboard/routes/dashboard.routes";

import { apiLimiter } from "./middleware/rateLimit.middleware";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(apiLimiter);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/jobs", jobRoutes);
app.use("/api/v1/applications", applicationRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use("/api/v1/dashboard", dashboardRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.send(" Job Portal API is running!");
});

export default app;
