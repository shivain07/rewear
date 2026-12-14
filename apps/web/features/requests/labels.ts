import type { RequestStatus, RequestType } from "@rewear/shared/requests";

export const requestTypeLabels: Record<RequestType, string> = {
    purchase: "Purchase",
    rent: "Rent",
};

export const requestStatusLabels: Record<RequestStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
    cancelled: "Cancelled",
    closed: "Closed",
};
