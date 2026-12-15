"use client";

import { ReceivedRequests } from "@/features/requests/components/received-requests";

export function SellerRequestsSection() {
    return (
        <div className="grid gap-6">
            <header className="grid gap-2">
                <h1 className="type-title">Buyer requests</h1>
                <p className="type-body max-w-xl text-muted-foreground">
                    Accept a request to keep the conversation open. Decline closes messaging for that
                    request.
                </p>
            </header>
            <ReceivedRequests />
        </div>
    );
}
