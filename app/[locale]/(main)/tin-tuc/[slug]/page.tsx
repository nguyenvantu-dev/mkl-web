import { Metadata } from 'next';
import { Suspense } from 'react';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { fetchArticleBySlug, fetchPublishedArticles, toArticle, sortArticlesByNewest, ArticleData } from '@/lib/api';
import { ArticleDetail } from '@/components/news/article-detail';
import { RelatedArticlesSection } from '@/components/news/related-articles';
import { setRequestLocale } from 'next-intl/server';

interface PageProps {
    params: Promise<{ slug: string; locale: string }>;
}

// React cache: deduplicates fetchArticleBySlug between generateMetadata and page render
const getArticle = cache(async (slug: string) => {
    return fetchArticleBySlug(slug);
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug, locale } = await params;
    const isVietnamese = locale === 'vi';

    try {
        const article = await getArticle(slug);
        if (!article) return {
            title: isVietnamese ? 'Bài viết không tồn tại' : 'Article not found'
        };

        const title = `${article.title} - Minh Khai Logistic`;
        const description = article.excerpt || article.title;
        const viPath = `/tin-tuc/${article.slug}`;
        const enPath = `/en/tin-tuc/${article.slug}`;
        const url = isVietnamese ? viPath : enPath;

        return {
            title,
            description,
            openGraph: {
                title,
                description,
                type: 'article',
                url,
                publishedTime: article.createdAt,
                modifiedTime: article.updatedAt,
                images: article.thumbnail ? [{ url: article.thumbnail }] : [{ url: '/og-image.jpg' }],
                siteName: 'Minh Khai Logistic',
                locale: isVietnamese ? 'vi_VN' : 'en_US',
            },
            twitter: {
                card: 'summary_large_image',
                title,
                description,
                images: article.thumbnail ? [article.thumbnail] : ['/og-image.jpg'],
            },
            alternates: {
                canonical: url,
                languages: {
                    vi: viPath,
                    en: enPath,
                    'x-default': viPath,
                },
            },
        };
    } catch {
        return {
            title: isVietnamese ? 'Tin tức Logistics' : 'Logistics News'
        };
    }
}

// Streamed related articles component
async function RelatedArticles({ currentArticleId }: { currentArticleId: string }) {
    try {
        const allPublished = await fetchPublishedArticles();
        const related = sortArticlesByNewest(allPublished.map(toArticle))
            .filter(a => a.id.toString() !== currentArticleId)
            .slice(0, 3);
        if (related.length === 0) return null;

        return <RelatedArticlesSection articles={related} />;
    } catch {
        return null;
    }
}

export default async function ArticleDetailPage({ params }: PageProps) {
    const { slug, locale } = await params;
    setRequestLocale(locale);

    // Uses cached version — no extra API call if generateMetadata already fetched it
    let articleData: ArticleData;
    try {
        articleData = await getArticle(slug);
    } catch {
        notFound();
    }

    if (!articleData || !articleData.published) {
        notFound();
    }

    const article = toArticle(articleData);

    const isVi = locale === 'vi';
    const localePrefix = isVi ? '' : '/en';
    const articleUrl = `https://mklexpress.com${localePrefix}/tin-tuc/${article.slug}`;

    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": isVi ? "Trang chủ" : "Home",
                "item": `https://mklexpress.com${localePrefix}/`
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": isVi ? "Tin tức" : "News",
                "item": `https://mklexpress.com${localePrefix}/tin-tuc`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": article.title,
                "item": articleUrl
            }
        ]
    };

    const articleLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "mainEntityOfPage": { "@type": "WebPage", "@id": articleUrl },
        "headline": article.title,
        "description": article.excerpt || article.title,
        "image": article.thumbnail ? [article.thumbnail] : ["https://mklexpress.com/og-image.jpg"],
        "datePublished": article.createdAt,
        "dateModified": article.updatedAt || article.createdAt,
        "author": { "@type": "Organization", "name": article.author || "Minh Khai Logistic" },
        "publisher": {
            "@type": "Organization",
            "name": "Minh Khai Logistic",
            "logo": { "@type": "ImageObject", "url": "https://mklexpress.com/logo/logo.png" }
        },
        "inLanguage": isVi ? 'vi-VN' : 'en-US'
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <ArticleDetail article={article} relatedArticles={[]} />
            <Suspense fallback={null}>
                <RelatedArticles currentArticleId={article.id} />
            </Suspense>
        </>
    );
}
