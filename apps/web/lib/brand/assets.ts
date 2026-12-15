/** Canonical public URLs for the web/PWA asset pack under `public/brand/2-website-and-pwa`. */
const PWA_BASE = "/brand/2-website-and-pwa";

export const brandColors = {
    green: "#1F4D3A",
    cream: "#F7F2E8",
    coral: "#F0784A",
} as const;

export const brandAssets = {
    pwaBase: PWA_BASE,
    faviconSvg: `${PWA_BASE}/favicon.svg`,
    appleTouchIcon: `${PWA_BASE}/apple-touch-icon.png`,
    ogImage: `${PWA_BASE}/og-image.png`,
    icons: {
        icon192: `${PWA_BASE}/icons/icon-192.png`,
        icon512: `${PWA_BASE}/icons/icon-512.png`,
        maskable192: `${PWA_BASE}/icons/icon-maskable-192.png`,
        maskable512: `${PWA_BASE}/icons/icon-maskable-512.png`,
        monochrome512: `${PWA_BASE}/icons/icon-monochrome-512.png`,
    },
    logoMarkSvg: "/brand/1-logo/svg/rewear-mark-color.svg",
} as const;

export const brandMeta = {
    name: "ReWear",
    shortName: "ReWear",
    description: "Discover clothing and connect with sellers.",
    tagline: "Give clothes another wear.",
} as const;