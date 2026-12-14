import { notFound, redirect } from "next/navigation";

import { categoryBySlug } from "@/lib/constants/marketplace";
import { appRoutes } from "@/lib/api/endpoints";

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const category = categoryBySlug(slug);

    if (!category) {
        notFound();
    }

    redirect(`${appRoutes.search}?category=${encodeURIComponent(category.query)}`);
}
