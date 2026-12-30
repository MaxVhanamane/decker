import { Router } from "express";
import { fetchUserDetails } from "../../middlewares/fetchUserDetails";
import { otpLimiter } from "../../middlewares/rateLimiter";
import {
  generateOtp,
  verifyOtp,
  generateForgetPasswordOtp,
  verifyForgotPasswordOtp,
  generateAccountDeletionOtp,
  verifyAccountDeletionOtp,
} from "../../controllers/otp.controller";

const router = Router();

router.post("/generate", otpLimiter, generateOtp);
router.post("/verify", otpLimiter, verifyOtp);
router.post("/forgot-password/generate", otpLimiter, generateForgetPasswordOtp);
router.post("/forgot-password/verify", otpLimiter, verifyForgotPasswordOtp);
router.post("/account-deletion/generate", fetchUserDetails, otpLimiter, generateAccountDeletionOtp);
router.post("/account-deletion/verify", fetchUserDetails, otpLimiter, verifyAccountDeletionOtp);

export default router;
