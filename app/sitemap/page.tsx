import Link from 'next/link';
import { PAGE_SEO, createPageMetadata } from '@/src/lib/seo';

export const metadata = createPageMetadata(PAGE_SEO.sitemap);

export default function SitemapPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-white">
      <section
        aria-labelledby="sitemap-heading"
        className="mx-auto max-w-[1080px] px-6 py-16 md:py-20"
      >
        <h1
          id="sitemap-heading"
          className="mb-8 text-3xl font-bold text-[#111]"
        >
          Sitemap
        </h1>

        <nav aria-label="Sitemap">
          <ul className="space-y-3">
            {Object.values(PAGE_SEO).map((page) => (
              <li key={page.path}>
                <Link
                  href={page.path}
                  className="underline underline-offset-4 text-[#111]"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  );
}
