import { Router } from "express";

import { authenticate } from "./auth.middleware.js";
import {
    becomeBuyerController,
    becomeSellerController,
    googleController,
    loginController,
    logoutController,
    meController,
    refreshController,
    registerController,
    resendVerificationController,
    verifyEmailController,
} from "./auth.controllers.js";

const router = Router();

router.post("/register", registerController);
router.get("/verify-email", verifyEmailController);
router.post("/resend-verification", resendVerificationController);
router.post("/login", loginController);
router.post("/google", googleController);
router.post("/refresh", refreshController);
router.post("/logout", logoutController);
router.get("/me", authenticate, meController);
router.post("/become-seller", authenticate, becomeSellerController);
router.post("/become-buyer", authenticate, becomeBuyerController);

export default router;
