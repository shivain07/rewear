import { EmptyState } from "@/components/shared/empty-state";
import { PageSection } from "@/components/layout/page-section";
import { RequireSession } from "@/features/auth/components/require-session";

export default function FavouritesPage() {
    return (
        <RequireSession>
            <PageSection title="Favourites">
                <EmptyState
                    title="Favourites are not available yet"
                    description="Saved listings will live here once the catalogue can store them."
                />
            </PageSection>
        </RequireSession>
    );
}
