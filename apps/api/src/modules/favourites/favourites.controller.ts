import type { RequestHandler } from "express";

import type { AuthContext } from "../auth/auth.types.js";
import { favouriteProductIdParamSchema } from "./favourites.validation.js";
import {
    addFavourite,
    FavouriteError,
    listFavouriteProductIds,
    listFavouriteProducts,
    removeFavourite,
} from "./favourites.service.js";

function respondWithFavouriteError(
    error: unknown,
    res: Parameters<RequestHandler>[1],
    next: Parameters<RequestHandler>[2],
) {
    if (error instanceof FavouriteError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
        return;
    }

    next(error);
}

export const getFavouriteIds: RequestHandler = async (req, res, next) => {
    try {
        const auth = res.locals.auth as AuthContext;
        const ids = await listFavouriteProductIds(auth.userId);

        res.json({
            success: true,
            data: ids,
        });
    } catch (error) {
        next(error);
    }
};

export const getFavourites: RequestHandler = async (req, res, next) => {
    try {
        const auth = res.locals.auth as AuthContext;
        const items = await listFavouriteProducts(auth.userId);

        res.json({
            success: true,
            data: items,
        });
    } catch (error) {
        next(error);
    }
};

export const putFavourite: RequestHandler = async (req, res, next) => {
    try {
        const auth = res.locals.auth as AuthContext;
        const parsedId = favouriteProductIdParamSchema.safeParse(
            req.params.productId,
        );

        if (!parsedId.success) {
            res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
            return;
        }

        const result = await addFavourite(auth.userId, parsedId.data);

        res.status(201).json({
            success: true,
            data: result,
        });
    } catch (error) {
        respondWithFavouriteError(error, res, next);
    }
};

export const deleteFavourite: RequestHandler = async (req, res, next) => {
    try {
        const auth = res.locals.auth as AuthContext;
        const parsedId = favouriteProductIdParamSchema.safeParse(
            req.params.productId,
        );

        if (!parsedId.success) {
            res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
            return;
        }

        const result = await removeFavourite(auth.userId, parsedId.data);

        res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        respondWithFavouriteError(error, res, next);
    }
};