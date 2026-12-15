import {
    ProductBackButton,
    ProductDetail,
} from "@/features/products/components/product-detail";

export default async function ProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <section className="page py-[1.2rem]">
            <ProductBackButton />
            <ProductDetail productId={id} />
        </section>
    );
}
