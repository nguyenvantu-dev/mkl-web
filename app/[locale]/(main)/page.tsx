import { HeroSection } from "@/components/home/hero";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { StatsSection } from "@/components/home/stats-section";
import { ServicesSection } from "@/components/home/services";
import { ValuePropSection } from "@/components/home/value-prop";
import { PartnersSection } from "@/components/home/partners";
import { NewsPreviewSection } from "@/components/home/news-preview";
import { fetchPublishedArticles, toArticle, sortArticlesByNewest } from "@/lib/api";
import { setRequestLocale } from 'next-intl/server';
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
            ? "Minh Khai Logistic (MKL Express) - Giải pháp vận chuyển toàn diện"
            : "Minh Khai Logistic (MKL Express) - Comprehensive Logistics Solutions",
        description: isVietnamese
            ? "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp. Vận tải, Chuyển phát nhanh, Thương mại điện tử."
            : "Leading comprehensive logistics solutions for businesses. Transport, Express Delivery, E-commerce.",
        alternates: {
            canonical: isVietnamese ? '/' : '/en',
            languages: {
                'vi': '/',
                'en': '/en',
            },
        },
    };
}

export default async function Home({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    // Fetch articles for news preview
    const articlesData = await fetchPublishedArticles();
    const articles = sortArticlesByNewest(articlesData.map(toArticle));

    return (
        <div className="flex flex-col min-h-screen">
            <HeroSection />
            <WhyChooseUs />
            <StatsSection />
            <ServicesSection />
            <ValuePropSection />
            <NewsPreviewSection articles={articles} />
            <PartnersSection />
        </div>
    );
}
