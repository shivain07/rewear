import type { UserRole } from "@rewear/shared/auth";

export const roleLabels: Record<UserRole, string> = {
    buyer: "Buyer",
    seller: "Seller",
    admin: "Admin",
};
