import { setRequestLocale } from 'next-intl/server';
import { fetchPublishedArticles, toArticle, sortArticlesByNewest } from '@/lib/api';
import { NewsList } from '@/components/news/news-list';
import { Metadata } from 'next';

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;
    const isVietnamese = locale === 'vi';

    const title = isVietnamese
        ? "Tin tức Logistics & Thị trường Vận tải - Minh Khải Logistic"
        : "Logistics News & Transport Market - Minh Khai Logistic";
    const description = isVietnamese
        ? "Cập nhật tin tức mới nhất về thị trường logistics, vận tải và hoạt động của Minh Khải Logistic. Kiến thức và xu hướng ngành vận chuyển."
        : "Latest news on logistics market, transportation and Minh Khai Logistic activities. Industry knowledge and trends.";
    const path = isVietnamese ? '/tin-tuc' : '/en/tin-tuc';

    return {
        title,
        description,
        alternates: {
            canonical: path,
            languages: {
                vi: '/tin-tuc',
                en: '/en/tin-tuc',
                'x-default': '/tin-tuc',
            },
        },
        openGraph: {
            title,
            description,
            url: path,
            type: 'website',
            siteName: 'Minh Khai Logistic',
            locale: isVietnamese ? 'vi_VN' : 'en_US',
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Minh Khai Logistic' }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ['/og-image.jpg'],
        },
    };
}

export default async function NewsPage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    const articlesData = await fetchPublishedArticles();
    const articles = sortArticlesByNewest(articlesData.map(toArticle));

    const isVi = locale === 'vi';
    const localePrefix = isVi ? '' : '/en';
    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isVi ? "Trang chủ" : "Home", "item": `https://mklexpress.com${localePrefix}/` },
            { "@type": "ListItem", "position": 2, "name": isVi ? "Tin tức" : "News", "item": `https://mklexpress.com${localePrefix}/tin-tuc` }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <NewsList articles={articles} />
        </>
    );
}
