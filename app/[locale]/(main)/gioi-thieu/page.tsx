import { IntroSection } from "@/components/about/intro";
import { HistoryStats } from "@/components/about/history-stats";
import { CEOQuote } from "@/components/about/ceo-quote";
import { ActivitiesGallery } from "@/components/about/activities-gallery";
import { PartnersSection } from "@/components/home/partners";
import { setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;
    const isVietnamese = locale === 'vi';

    const title = isVietnamese
        ? "Về Minh Khải Logistic - Tầm nhìn & Giá trị cốt lõi"
        : "About Minh Khai Logistic - Vision & Core Values";
    const description = isVietnamese
        ? "Tìm hiểu về lịch sử, tầm nhìn và giá trị cốt lõi của Minh Khải Logistic. Đối tác chiến lược tin cậy trong lĩnh vực vận tải và logistics."
        : "Learn about the history, vision and core values of Minh Khai Logistic. A trusted strategic partner in transport and logistics.";
    const path = isVietnamese ? '/gioi-thieu' : '/en/gioi-thieu';

    return {
        title,
        description,
        alternates: {
            canonical: path,
            languages: {
                vi: '/gioi-thieu',
                en: '/en/gioi-thieu',
                'x-default': '/gioi-thieu',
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

export default async function AboutPage({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    const isVi = locale === 'vi';
    const localePrefix = isVi ? '' : '/en';
    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isVi ? "Trang chủ" : "Home", "item": `https://mklexpress.com${localePrefix}/` },
            { "@type": "ListItem", "position": 2, "name": isVi ? "Giới thiệu" : "About", "item": `https://mklexpress.com${localePrefix}/gioi-thieu` }
        ]
    };

    return (
        <div className="flex flex-col min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <IntroSection />
            <HistoryStats />
            <CEOQuote />
            <ActivitiesGallery />
            <PartnersSection />
        </div>
    );
}
