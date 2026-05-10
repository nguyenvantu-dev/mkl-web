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

    return {
        title: isVietnamese
            ? "Tin tức ngành Logistics & Vận tải - Minh Khải Logistic"
            : "Logistics & Transport Industry News - Minh Khai Logistic",
        description: isVietnamese
            ? "Cập nhật tin tức mới nhất về thị trường logistics, vận tải và xu hướng ngành vận chuyển tại Việt Nam."
            : "Latest news on logistics market, transportation and shipping trends in Vietnam.",
        alternates: {
            canonical: isVietnamese ? '/tin-tuc/nganh' : '/en/tin-tuc/nganh',
            languages: {
                'vi': '/tin-tuc/nganh',
                'en': '/en/tin-tuc/nganh',
            },
        },
    };
}

export default async function IndustryNewsPage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);
    const isVietnamese = locale === 'vi';

    const articlesData = await fetchPublishedArticles('INDUSTRY');
    const articles = sortArticlesByNewest(articlesData.map(toArticle));

    return (
        <NewsList
            articles={articles}
            title={isVietnamese ? "Tin tức ngành" : "Industry News"}
            subtitle={isVietnamese ? "Xu hướng và cập nhật thị trường Logistics" : "Logistics market trends and updates"}
        />
    );
}
