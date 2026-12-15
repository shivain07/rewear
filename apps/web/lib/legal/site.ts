/** Public legal copy — override via NEXT_PUBLIC_* in production. */
export const siteLegal = {
    effectiveDate: "15 December 2026",
    entityName: process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME ?? "ReWear",
    contactEmail:
        process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@contact.letsrewear.shop",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://letsrewear.shop",
    governingLaw: "the laws of India",
    jurisdiction: "the courts at Bengaluru, Karnataka, India",
    minimumAge: 18,
} as const;