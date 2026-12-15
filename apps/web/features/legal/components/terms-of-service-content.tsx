import Link from "next/link";

import { appRoutes } from "@/lib/api/endpoints";
import { siteLegal } from "@/lib/legal/site";

export function TermsOfServiceContent() {
    const {
        entityName,
        contactEmail,
        siteUrl,
        governingLaw,
        jurisdiction,
        minimumAge,
    } = siteLegal;

    return (
        <>
            <p>
                These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
                {siteUrl} and related services (the &ldquo;Service&rdquo;) operated by{" "}
                <strong>{entityName}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
                &ldquo;ReWear&rdquo;).
            </p>
            <p>
                By creating an account, signing in (including with Google), or using the
                Service, you agree to these Terms and our{" "}
                <Link href={appRoutes.privacy}>Privacy Policy</Link>. If you do not agree, do
                not use the Service.
            </p>
            <p>
                Questions: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            <h2>1. What ReWear is</h2>
            <p>
                ReWear is an online platform where users can browse clothing and footwear
                listings, post listings, send purchase or rent requests, and message other
                users.
            </p>
            <p>
                <strong>ReWear is a connection platform only.</strong> We do not process
                payments or refunds, provide checkout or escrow, ship items, or manage
                rentals. Any price, payment, delivery, return, or rental terms are solely
                between buyer and seller.
            </p>

            <h2>2. Eligibility</h2>
            <p>
                You must be at least {minimumAge} years old and able to form a binding
                contract where you live. You represent that the information you provide is
                accurate and that you will keep it updated.
            </p>

            <h2>3. Accounts and sign-in</h2>
            <ul>
                <li>
                    You may register with email and password or use Google Sign-In where
                    offered. You are responsible for activity on your account.
                </li>
                <li>
                    If you use Google Sign-In, you also agree to Google&apos;s terms. We use
                    Google only to authenticate you, as described in our Privacy Policy.
                </li>
                <li>
                    Do not create multiple accounts to evade restrictions or abuse the
                    Service.
                </li>
                <li>We may require email verification before certain actions.</li>
            </ul>

            <h2>4. User content and listings</h2>
            <p>
                You may submit listings, messages, and other material (&ldquo;User
                Content&rdquo;). You retain ownership, but grant ReWear a non-exclusive,
                worldwide, royalty-free license to host, store, display, and distribute your
                User Content only as needed to operate the Service.
            </p>
            <p>You represent that your listings are accurate and that you have the right to share them.</p>
            <p>
                You must not post content that is fraudulent, infringing, harassing, illegal,
                spam, or that attempts to compromise security or access others&apos; accounts.
            </p>
            <p>
                We may remove content or suspend accounts if we believe you violated these
                Terms or harmed the Service or other users. Report concerns to{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            <h2>5. Requests, messages, and dealings between users</h2>
            <p>
                Purchase or rent requests are expressions of interest, not binding contracts on
                ReWear. Sellers may accept or decline. You deal with other users at your own
                risk; ReWear is not a party to agreements between users.
            </p>
            <p>Do not share passwords, OTPs, or full payment card numbers in chat.</p>

            <h2>6. Prices and currency</h2>
            <p>
                Listings use whole Indian rupees (INR) unless we state otherwise. Displayed
                prices are set by sellers.
            </p>

            <h2>7. Intellectual property</h2>
            <p>
                The Service name, logo, software, and design (excluding User Content) are
                owned by us or our licensors. Do not copy or misuse our branding without
                permission.
            </p>

            <h2>8. Third-party services</h2>
            <p>
                The Service relies on third parties (for example Google for sign-in, email
                providers, and image hosting). Their terms apply to those services.
            </p>

            <h2>9. Privacy</h2>
            <p>
                Our <Link href={appRoutes.privacy}>Privacy Policy</Link> explains how we
                collect and use personal data, including from Google Sign-In. It is
                incorporated into these Terms.
            </p>

            <h2>10. Disclaimers</h2>
            <p>
                THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;. TO
                THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR
                IMPLIED. We do not warrant that listings are genuine or that users will
                complete transactions.
            </p>

            <h2>11. Limitation of liability</h2>
            <p>
                TO THE FULLEST EXTENT PERMITTED BY LAW, WE WILL NOT BE LIABLE FOR INDIRECT,
                INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE
                OF THE SERVICE OR DEALINGS WITH OTHER USERS. OUR TOTAL LIABILITY FOR ANY CLAIM
                WILL NOT EXCEED THE GREATER OF INR 5,000 OR THE AMOUNT YOU PAID US IN THE
                TWELVE MONTHS BEFORE THE CLAIM (typically zero while the Service has no paid
                features). Some jurisdictions do not allow certain limits; where applicable,
                our liability is limited to the maximum permitted by law.
            </p>

            <h2>12. Indemnity</h2>
            <p>
                You agree to indemnify and hold harmless ReWear and its operators from claims
                arising from your User Content, your use of the Service, your dealings with
                other users, or your violation of these Terms or applicable law.
            </p>

            <h2>13. Changes</h2>
            <p>
                We may change the Service or these Terms. We will post updates on this page
                and update the effective date. Continued use after changes constitutes
                acceptance where permitted by law.
            </p>

            <h2>14. Termination</h2>
            <p>
                You may stop using the Service at any time. We may suspend or terminate
                access for any reason, including breach of these Terms. To request account
                deletion, contact{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            <h2>15. Governing law and disputes</h2>
            <p>
                These Terms are governed by {governingLaw}, without regard to conflict-of-law
                rules. {jurisdiction} will have jurisdiction unless mandatory consumer laws
                require otherwise. Before filing a claim, contact us at{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a> to try to resolve the
                dispute informally.
            </p>

            <h2>16. Contact</h2>
            <p>
                <strong>{entityName}</strong>
                <br />
                Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                <br />
                Website: {siteUrl}
            </p>
        </>
    );
}