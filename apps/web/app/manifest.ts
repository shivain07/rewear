import type { MetadataRoute } from "next";

import { brandAssets, brandColors, brandMeta } from "@/lib/brand/assets";

export default function manifest(): MetadataRoute.Manifest {
    const { icons } = brandAssets;

    return {
        id: "/",
        name: brandMeta.name,
        short_name: brandMeta.shortName,
        description: brandMeta.tagline,
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: brandColors.cream,
        theme_color: brandColors.green,
        icons: [
            {
                src: icons.icon192,
                sizes: "192x192",
                type: "image/png",
                purpose: "any",
            },
            {
                src: icons.icon512,
                sizes: "512x512",
                type: "image/png",
                purpose: "any",
            },
            {
                src: icons.maskable192,
                sizes: "192x192",
                type: "image/png",
                purpose: "maskable",
            },
            {
                src: icons.maskable512,
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
            {
                src: icons.monochrome512,
                sizes: "512x512",
                type: "image/png",
                purpose: "monochrome",
            },
        ],
    };
}