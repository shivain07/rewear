import { Router } from "express";

import { authenticate } from "../auth/auth.middleware.js";
import {
    deleteFavourite,
    getFavouriteIds,
    getFavourites,
    putFavourite,
} from "./favourites.controller.js";

const router = Router();

router.use(authenticate);

router.get("/ids", getFavouriteIds);
router.get("/", getFavourites);
router.put("/:productId", putFavourite);
router.delete("/:productId", deleteFavourite);

export default router;