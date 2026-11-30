import React from 'react'
import Sitemap from './Sitemap'

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata = {
    title: "Sitemap | Arya Insulation",
    description:
        "Find every page on the Arya Insulation website: supermarket rack categories, products, projects, store setup articles and contact details.",
 
};

export default function page() {
    return (
        <Sitemap />
    )
}
