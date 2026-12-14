import { z } from "zod";

import type { ApiResponse } from "./common.js";
import type { Product } from "./products.js";

export const favouriteProductIdParamSchema = z.string().uuid();

/** Matches `GET /api/favourites/ids`. */
export type FavouriteProductIdsResponse = ApiResponse<string[]>;

/** Matches `GET /api/favourites`. */
export type FavouriteListResponse = ApiResponse<Product[]>;