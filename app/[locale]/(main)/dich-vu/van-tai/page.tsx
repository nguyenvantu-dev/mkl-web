import { TransportHero } from "@/components/services/hero";
import { SolutionsGrid } from "@/components/services/solutions-grid";
import { ProcessSteps } from "@/components/services/process-steps";
import { CommitmentsAndTrust } from "@/components/services/commitments-trust";
import { ContractGallery } from "@/components/services/contract-gallery";
import { FAQSection } from "@/components/services/faq";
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
        ? "Dịch vụ Vận chuyển Hàng hóa Toàn Quốc - Minh Khải Logistic"
        : "Nationwide Freight Transport Services - Minh Khai Logistic";
    const description = isVietnamese
        ? "Dịch vụ vận tải Bắc - Trung - Nam, xe container lạnh, vận chuyển nông sản chuyên nghiệp. Cam kết đúng tiến độ - An toàn - Tiết kiệm chi phí."
        : "North - Central - South transport services, refrigerated containers, professional agricultural transport. Committed to schedule - Safety - Cost savings.";
    const path = isVietnamese ? '/dich-vu/van-tai' : '/en/dich-vu/van-tai';

    return {
        title,
        description,
        alternates: {
            canonical: path,
            languages: {
                vi: '/dich-vu/van-tai',
                en: '/en/dich-vu/van-tai',
                'x-default': '/dich-vu/van-tai',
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

export default async function TransportServicePage({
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
            { "@type": "ListItem", "position": 2, "name": isVi ? "Dịch vụ" : "Services", "item": `https://mklexpress.com${localePrefix}/dich-vu/van-tai` },
            { "@type": "ListItem", "position": 3, "name": isVi ? "Vận tải" : "Transport", "item": `https://mklexpress.com${localePrefix}/dich-vu/van-tai` }
        ]
    };

    const serviceLd = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": isVi ? "Vận chuyển hàng hóa toàn quốc" : "Nationwide Freight Transport",
        "provider": { "@id": "https://mklexpress.com/#organization" },
        "areaServed": { "@type": "Country", "name": "Vietnam" },
        "name": isVi
            ? "Dịch vụ Vận chuyển Hàng hóa Toàn Quốc"
            : "Nationwide Freight Transport Services",
        "description": isVi
            ? "Dịch vụ vận tải Bắc - Trung - Nam, xe container lạnh, vận chuyển nông sản chuyên nghiệp."
            : "North - Central - South transport services, refrigerated containers, professional agricultural transport.",
        "url": `https://mklexpress.com${localePrefix}/dich-vu/van-tai`
    };

    return (
        <div className="flex flex-col min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
            />
            <TransportHero />
            <SolutionsGrid />
            <ProcessSteps />
            <CommitmentsAndTrust />
            <ContractGallery />
            <FAQSection />
        </div>
    );
}
