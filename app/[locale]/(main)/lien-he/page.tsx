import { ContactInfo } from "@/components/contact/contact-info";
import { ContactForm } from "@/components/contact/contact-form";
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
        ? "Liên hệ Minh Khải Logistic - Tư vấn vận chuyển 24/7"
        : "Contact Minh Khai Logistic - 24/7 Shipping Consultation";
    const description = isVietnamese
        ? "Liên hệ ngay với Minh Khải Logistic để được tư vấn giải pháp vận chuyển tối ưu. Hotline: 0979 250 080. Hỗ trợ 24/7."
        : "Contact Minh Khai Logistic for optimal shipping solutions. Hotline: 0979 250 080. 24/7 Support.";
    const path = isVietnamese ? '/lien-he' : '/en/lien-he';

    return {
        title,
        description,
        alternates: {
            canonical: path,
            languages: {
                vi: '/lien-he',
                en: '/en/lien-he',
                'x-default': '/lien-he',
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

export default async function ContactPage({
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
            { "@type": "ListItem", "position": 2, "name": isVi ? "Liên hệ" : "Contact", "item": `https://mklexpress.com${localePrefix}/lien-he` }
        ]
    };

    return (
        <div className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <div className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
