import { MarketplaceShell } from "@/components/layout/marketplace-shell";

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
    return <MarketplaceShell>{children}</MarketplaceShell>;
}
