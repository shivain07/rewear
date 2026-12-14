import { MessageSquare, Search, Handshake } from "lucide-react";

import { LandingActions } from "@/features/landing/components/landing-actions";

const steps = [
    {
        icon: Search,
        title: "Browse listings",
        description:
            "Look through clothes listed for sale or rent. Filter by size, condition, category, and price.",
    },
    {
        icon: MessageSquare,
        title: "Send a request",
        description:
            "Ask to buy or rent an item and include a note. The seller can accept or decline.",
    },
    {
        icon: Handshake,
        title: "Arrange it yourselves",
        description:
            "Once a request is accepted, talk in the inbox and settle the exchange between you.",
    },
] as const;

export function LandingPage() {
    return (
        <>
            <section className="page py-(--space-page)">
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                    <div>
                        <p className="type-body font-medium text-muted-foreground">
                            Clothing, passed on
                        </p>
                        <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
                            Give clothes a second life.
                        </h1>
                        <p className="type-body mt-4 max-w-xl text-muted-foreground">
                            ReWear connects people who want to sell or rent clothes with
                            people who want them. You discover listings and talk to the
                            seller. The actual exchange stays between you.
                        </p>
                        <div className="mt-8">
                            <LandingActions />
                        </div>
                    </div>
                    <div className="surface grid gap-4 p-(--space-panel)">
                        <p className="type-panel-title">What stays simple</p>
                        <ul className="grid gap-3">
                            <li className="type-body text-muted-foreground">
                                Listings show price, size, condition, and whether the item
                                is for sale or rent.
                            </li>
                            <li className="type-body text-muted-foreground">
                                A request starts a conversation with the seller.
                            </li>
                            <li className="type-body text-muted-foreground">
                                One account can browse as a buyer and list clothes later.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="border-y border-border bg-card">
                <div className="page py-(--space-page)">
                    <h2 className="type-panel-title">How it works</h2>
                    <p className="type-body mt-2 max-w-xl text-muted-foreground">
                        Three steps from finding a piece to talking with the person who
                        listed it.
                    </p>
                    <ol className="mt-8 grid gap-4 md:grid-cols-3">
                        {steps.map((step, index) => (
                            <li key={step.title} className="surface grid gap-3 p-(--space-panel)">
                                <div className="flex items-center gap-3">
                                    <span className="control-square inline-flex items-center justify-center bg-muted">
                                        <step.icon className="control-icon" aria-hidden />
                                    </span>
                                    <span className="type-body text-muted-foreground">
                                        0{index + 1}
                                    </span>
                                </div>
                                <h3 className="type-body font-medium">{step.title}</h3>
                                <p className="type-body text-muted-foreground">
                                    {step.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="page py-(--space-page)">
                <div className="grid gap-4 md:grid-cols-2">
                    <article className="surface grid gap-2 p-(--space-panel)">
                        <h2 className="type-panel-title">For buyers</h2>
                        <p className="type-body text-muted-foreground">
                            Search the wardrobe, open a listing, and request to purchase
                            or rent it. Track that request and keep the conversation in
                            one place.
                        </p>
                    </article>
                    <article className="surface grid gap-2 p-(--space-panel)">
                        <h2 className="type-panel-title">For sellers</h2>
                        <p className="type-body text-muted-foreground">
                            List a piece with photos, a price in rupees, and a condition.
                            Review incoming requests and accept or decline them.
                        </p>
                    </article>
                </div>
            </section>
        </>
    );
}
