import { PageSection } from "@/components/layout/page-section";
import { RequireSession } from "@/features/auth/components/require-session";
import { FavouritesListing } from "@/features/favourites/components/favourites-listing";

export default function FavouritesPage() {
    return (
        <RequireSession>
            <PageSection
                title="Favourites"
                description="Listings you have saved for later."
            >
                <FavouritesListing />
            </PageSection>
        </RequireSession>
    );
}
