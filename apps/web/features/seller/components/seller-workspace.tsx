"use client";

import { useQuery } from "@tanstack/react-query";

import { ErrorState } from "@/components/shared/error-state";
import { ListingForm } from "@/features/seller/components/listing-form";
import { SellerListings } from "@/features/seller/components/seller-listings";
import { SellerProfileForm } from "@/features/seller/components/seller-profile-form";
import { ReceivedRequests } from "@/features/requests/components/received-requests";
import { getMySellerProfile, getSellerDashboard } from "@/features/seller/api/seller";
import { getApiErrorMessage, isApiStatus } from "@/lib/api/error-message";

const dashboardLabels = [
    ["totalProducts", "Listings"],
    ["activeProducts", "Active"],
    ["outOfStockProducts", "Out of stock"],
    ["archivedProducts", "Archived"],
    ["totalStock", "Pieces in stock"],
] as const;

export function SellerWorkspace() {
    const profileQuery = useQuery({
        queryKey: ["seller", "profile"],
        queryFn: getMySellerProfile,
        retry: (failureCount, error) => !isApiStatus(error, 404) && failureCount < 2,
    });
    const profileMissing = profileQuery.isError && isApiStatus(profileQuery.error, 404);
    const profile = profileQuery.data?.data;
    const dashboardQuery = useQuery({
        queryKey: ["seller", "dashboard"],
        queryFn: getSellerDashboard,
        enabled: Boolean(profile),
    });

    if (profileQuery.isLoading) {
        return <p className="type-body text-muted-foreground">Loading your shop…</p>;
    }

    if (profileMissing) {
        return (
            <div className="grid max-w-xl gap-4">
                <p className="type-body text-muted-foreground">
                    A shop profile is required before you can publish listings.
                </p>
                <SellerProfileForm />
            </div>
        );
    }

    if (profileQuery.isError || !profile) {
        return (
            <ErrorState
                message={getApiErrorMessage(profileQuery.error, "Unable to load your shop profile.")}
                onRetry={() => profileQuery.refetch()}
            />
        );
    }

    const stats = dashboardQuery.data?.data;

    return (
        <div className="grid gap-12">
            <section className="grid max-w-xl gap-4">
                <h2 className="type-panel-title">Shop</h2>
                <SellerProfileForm key={profile.updatedAt} profile={profile} />
            </section>

            <section className="grid gap-4">
                <h2 className="type-panel-title">Overview</h2>
                {dashboardQuery.isLoading ? (
                    <p className="type-body text-muted-foreground">Loading overview…</p>
                ) : null}
                {dashboardQuery.isError ? (
                    <ErrorState
                        message={getApiErrorMessage(dashboardQuery.error, "Unable to load the overview.")}
                        onRetry={() => dashboardQuery.refetch()}
                    />
                ) : null}
                {stats ? (
                    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {dashboardLabels.map(([key, label]) => (
                            <div key={key} className="surface p-4">
                                <dt className="type-body text-muted-foreground">{label}</dt>
                                <dd className="type-title mt-2">{stats[key]}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
            </section>

            <section className="grid max-w-xl gap-4">
                <h2 className="type-panel-title">New listing</h2>
                <ListingForm />
            </section>

            <section className="grid gap-4">
                <h2 className="type-panel-title">Your listings</h2>
                <SellerListings />
            </section>

            <section className="grid gap-4">
                <h2 className="type-panel-title">Requests</h2>
                <p className="type-body max-w-xl text-muted-foreground">
                    Accept a request to keep the conversation open. Decline closes messaging for that request.
                </p>
                <ReceivedRequests />
            </section>
        </div>
    );
}
