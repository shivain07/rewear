import Link from "next/link";

import { brandAssets, brandMeta } from "@/lib/brand/assets";
import { appRoutes } from "@/lib/api/endpoints";

export function BrandLink() {
    return (
        <Link
            href={appRoutes.landing}
            className="flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight"
        >
            <img src={brandAssets.logoMarkSvg} alt="" className="size-7" />
            {brandMeta.name}
        </Link>
    );
}
