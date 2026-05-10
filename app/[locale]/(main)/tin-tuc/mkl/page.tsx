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
            ? "Tin tức MKL - Hoạt động & Sự kiện - Minh Khải Logistic"
            : "MKL News - Activities & Events - Minh Khai Logistic",
        description: isVietnamese
            ? "Cập nhật những hoạt động, sự kiện và thông tin mới nhất từ công ty Minh Khải Logistic."
            : "Latest activities, events and news from Minh Khai Logistic.",
        alternates: {
            canonical: isVietnamese ? '/tin-tuc/mkl' : '/en/tin-tuc/mkl',
            languages: {
                'vi': '/tin-tuc/mkl',
                'en': '/en/tin-tuc/mkl',
            },
        },
    };
}

export default async function MKLNewsPage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);
    const isVietnamese = locale === 'vi';

    const articlesData = await fetchPublishedArticles('MKL');
    const articles = sortArticlesByNewest(articlesData.map(toArticle));

    return (
        <NewsList
            articles={articles}
            title={isVietnamese ? "Tin tức MKL" : "MKL News"}
            subtitle={isVietnamese ? "Hoạt động và sự kiện từ Minh Khải Logistic" : "Activities and events from Minh Khai Logistic"}
        />
    );
}
