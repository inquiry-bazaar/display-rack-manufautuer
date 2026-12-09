import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";
import { getAllSlugs } from "@/utils/products";

const SITE_URL = "https://supermarketrack.net";

const staticPages = [
    "/",
    "/about-us",
    "/our-products",
    "/our-articles",
    "/contact-us",
    "/gallery",
    "/sitemap",
    "/supermarket-racks-in-delhi",
    "/supermarket-racks-in-gurugram",
    "/supermarket-racks-in-noida",
];

function escapeXml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

function createUrlEntry(path, lastModified) {
    const lastmod = lastModified
        ? `<lastmod>${lastModified.toISOString()}</lastmod>`
        : "";

    return `<url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc>${lastmod}</url>`;
}

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
    await connectDB();

    const articles = await Blog.find({ publishDate: { $lte: new Date() } })
        .select("slug updatedAt")
        .lean();

    const paths = [
        ...staticPages,
        ...getAllSlugs().map((slug) => `/${encodeURIComponent(slug)}`),
        ...articles.map((article) => ({
            path: `/our-articles/${encodeURIComponent(article.slug)}`,
            lastModified: article.updatedAt,
        })),
    ];

    const entries = paths.map((entry) =>
        typeof entry === "string"
            ? createUrlEntry(entry)
            : createUrlEntry(entry.path, entry.lastModified)
    );

    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600",
        },
    });
}