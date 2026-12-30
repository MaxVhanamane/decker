import { Router } from "express";
import { changePassword } from "../../controllers/password.controller";
import { otpLimiter } from "../../middlewares/rateLimiter";

const router = Router();

router.post("/change", otpLimiter, changePassword);

export default router;
