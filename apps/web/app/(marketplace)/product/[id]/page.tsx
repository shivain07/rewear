import { ProductDetail } from "@/features/products/components/product-detail";

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <section className="page py-(--space-page)">
            <ProductDetail productId={id} />
        </section>
    );
}
