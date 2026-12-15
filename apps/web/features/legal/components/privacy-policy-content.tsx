import Link from "next/link";

import { appRoutes } from "@/lib/api/endpoints";
import { siteLegal } from "@/lib/legal/site";

export function PrivacyPolicyContent() {
    const { entityName, contactEmail, siteUrl } = siteLegal;

    return (
        <>
            <p>
                <strong>{entityName}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
                &ldquo;ReWear&rdquo;) operates {siteUrl} (the &ldquo;Service&rdquo;). This
                Privacy Policy describes how we collect, use, disclose, and protect
                information when you use the Service.
            </p>
            <p>
                ReWear is a clothing marketplace that helps buyers and sellers discover
                listings and communicate. We do not process payments or fulfil orders; any
                payment or exchange happens directly between users.
            </p>
            <p>
                If you have questions, contact us at{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            <h2>1. Information we collect</h2>
            <p>
                <strong>Information you provide</strong>
            </p>
            <ul>
                <li>
                    <strong>Account:</strong> name, email address, password (stored only as a
                    secure hash; Google-only accounts may not have a password).
                </li>
                <li>
                    <strong>Listings:</strong> titles, descriptions, prices, categories,
                    sizes, condition, and photos you upload.
                </li>
                <li>
                    <strong>Buyer–seller activity:</strong> purchase or rent requests,
                    messages in conversations, and favourites you save.
                </li>
                <li>
                    <strong>Support:</strong> information you send when you contact us.
                </li>
            </ul>
            <p>
                <strong>Information from Google Sign-In</strong>
            </p>
            <p>
                If you choose Continue with Google, we receive an ID token from Google and
                verify it on our servers. From that token we use your Google account ID
                (stored to recognize your login), your email address (only if Google marks
                it as verified), and your display name (if provided) when we create your
                account. We do not receive or store your Google password, and we do not
                request access to Gmail, Drive, Calendar, or other Google data beyond what
                is needed to sign you in with a verified email.
            </p>
            <p>
                Google&apos;s privacy practices are described at{" "}
                <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    policies.google.com/privacy
                </a>
                .
            </p>
            <p>
                <strong>Information collected automatically</strong>
            </p>
            <ul>
                <li>
                    <strong>Session and security:</strong> access tokens and a refresh token
                    stored in an httpOnly cookie named{" "}
                    <code className="text-foreground">rewear_refresh_token</code> (path
                    limited to authentication routes), used to keep you signed in.
                </li>
                <li>
                    <strong>Technical data:</strong> IP address, browser or device type, and
                    similar log data for security and troubleshooting.
                </li>
            </ul>
            <p>
                We do not currently use third-party advertising or analytics cookies as
                described in this policy. If we add analytics later, we will update this
                policy.
            </p>

            <h2>2. How we use information</h2>
            <p>We use information to:</p>
            <ul>
                <li>Create and manage your account and authenticate you (including Google sign-in).</li>
                <li>Send email verification messages when you register with email and password.</li>
                <li>Display listings, requests, messages, notifications, and favourites.</li>
                <li>Operate, secure, and improve the Service.</li>
                <li>Comply with law and enforce our terms.</li>
            </ul>

            <h2>3. Google user data — limited use</h2>
            <p>
                ReWear&apos;s use of information received from Google APIs adheres to the{" "}
                <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Google API Services User Data Policy
                </a>
                , including the Limited Use requirements. We use Google-provided identity
                information only to authenticate you and link or create your ReWear account.
                We do not sell Google user data or use it for advertising.
            </p>

            <h2>4. How we share information</h2>
            <ul>
                <li>
                    <strong>Between users:</strong> Your name and listing content (and
                    messages you send) are visible to other users as part of normal
                    marketplace use.
                </li>
                <li>
                    <strong>Service providers:</strong> Google (sign-in), Resend
                    (transactional email), ImageKit (listing images), and hosting providers
                    for our database and API, only as needed to run the Service.
                </li>
                <li>
                    <strong>Legal and safety:</strong> When required by law or to protect
                    rights, safety, and security.
                </li>
            </ul>
            <p>We do not sell your personal information.</p>

            <h2>5. Data retention</h2>
            <p>
                We keep information while your account is active or as needed to provide the
                Service, resolve disputes, and meet legal obligations. You may request account
                deletion (see below); some logs or backups may persist for a limited period.
            </p>

            <h2>6. Security</h2>
            <p>
                We use reasonable technical and organizational measures (including hashed
                passwords, HTTPS in production, and httpOnly cookies for refresh tokens). No
                method of transmission or storage is completely secure.
            </p>

            <h2>7. Your choices and rights</h2>
            <p>
                Depending on where you live, you may have rights to access, correct, delete,
                or restrict certain processing of your personal data. To exercise rights or
                ask questions, email{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. We may need to verify
                your identity.
            </p>

            <h2>8. Account deletion</h2>
            <p>
                Request deletion of your account and associated personal data by contacting{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>

            <h2>9. Children</h2>
            <p>
                The Service is not directed to children under 13. We do not knowingly collect
                personal data from children. Contact us if you believe a child has provided
                data.
            </p>

            <h2>10. Changes to this policy</h2>
            <p>
                We may update this Privacy Policy from time to time. We will post the new
                version on this page and update the effective date. See also our{" "}
                <Link href={appRoutes.terms}>Terms of Service</Link>.
            </p>

            <h2>11. Contact</h2>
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