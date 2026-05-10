import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import ChatbotWidget from '@/components/chatbot/chatbot-widget';

const montserrat = Montserrat({
    variable: "--font-montserrat",
    subsets: ["latin", "vietnamese"],
    weight: ["400", "500", "600", "700"],
});

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;

    const isVietnamese = locale === 'vi';

    return {
        title: {
            default: isVietnamese
                ? "Minh Khai Logistic (MKL Express) - Giải pháp vận chuyển toàn diện"
                : "Minh Khai Logistic (MKL Express) - Comprehensive Logistics Solutions",
            template: "%s | Minh Khai Logistic (MKL Express)",
        },
        description: isVietnamese
            ? "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp. Vận tải, Chuyển phát nhanh, Thương mại điện tử."
            : "Leading comprehensive logistics solutions for businesses. Transport, Express Delivery, E-commerce.",
        keywords: isVietnamese
            ? ["logistics", "vận tải", "chuyển phát nhanh", "Minh Khải", "vận chuyển hàng hóa", "logistics Việt Nam"]
            : ["logistics", "transport", "express delivery", "Minh Khai", "cargo shipping", "Vietnam logistics"],
        authors: [{ name: "Minh Khai Logistic" }],
        creator: "Minh Khai Logistic",
        publisher: "Minh Khai Logistic",
        metadataBase: new URL("https://mklexpress.com"),
        alternates: {
            canonical: isVietnamese ? "/" : "/en",
            languages: {
                'vi': '/',
                'en': '/en',
                'x-default': '/',
            },
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        openGraph: {
            type: "website",
            locale: isVietnamese ? "vi_VN" : "en_US",
            url: "https://mklexpress.com",
            siteName: "Minh Khai Logistic (MKL Express)",
            title: isVietnamese
                ? "Minh Khai Logistic (MKL Express) - Giải pháp vận chuyển toàn diện"
                : "Minh Khai Logistic (MKL Express) - Comprehensive Logistics Solutions",
            description: isVietnamese
                ? "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp. Vận tải, Chuyển phát nhanh, Thương mại điện tử."
                : "Leading comprehensive logistics solutions for businesses. Transport, Express Delivery, E-commerce.",
            images: [
                {
                    url: "/og-image.jpg",
                    width: 1200,
                    height: 630,
                    alt: "Minh Khai Logistic",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: isVietnamese
                ? "Minh Khai Logistic (MKL Express) - Giải pháp vận chuyển toàn diện"
                : "Minh Khai Logistic (MKL Express) - Comprehensive Logistics Solutions",
            description: isVietnamese
                ? "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp."
                : "Leading comprehensive logistics solutions for businesses.",
            images: ["/og-image.jpg"],
        },
    };
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Validate locale
    if (!routing.locales.includes(locale as typeof routing.locales[number])) {
        notFound();
    }

    // Enable static rendering
    setRequestLocale(locale);

    // Get messages for the current locale
    const messages = await getMessages();

    const localBusinessLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://mklexpress.com/#localbusiness",
        "name": "Minh Khai Logistic",
        "image": "https://mklexpress.com/og-image.jpg",
        "logo": "https://mklexpress.com/logo/logo.png",
        "description": locale === 'vi'
            ? "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp. Vận tải, Chuyển phát nhanh, Thương mại điện tử."
            : "Leading comprehensive logistics solutions for businesses. Transport, Express Delivery, E-commerce.",
        "telephone": "+84979250080",
        "email": "contact@mklexpress.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Số 15, Ngõ 1, Phố Đại Đồng",
            "addressLocality": "Hoàng Mai",
            "addressRegion": "Hà Nội",
            "postalCode": "100000",
            "addressCountry": "VN"
        },
        "url": "https://mklexpress.com",
        "sameAs": [
            "https://www.facebook.com/minhkhailogistic.vn",
            "https://zalo.me/0979250080"
        ],
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ],
            "opens": "08:00",
            "closes": "17:30"
        },
        "priceRange": "$$"
    };

    const organizationLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://mklexpress.com/#organization",
        "name": "Minh Khai Logistic",
        "url": "https://mklexpress.com",
        "logo": "https://mklexpress.com/logo/logo.png",
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+84979250080",
            "contactType": "customer service",
            "areaServed": "VN",
            "availableLanguage": ["Vietnamese", "English"]
        },
        "sameAs": [
            "https://www.facebook.com/minhkhailogistic.vn",
            "https://zalo.me/0979250080"
        ]
    };

    const websiteLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://mklexpress.com/#website",
        "url": "https://mklexpress.com",
        "name": "Minh Khai Logistic",
        "inLanguage": locale === 'vi' ? 'vi-VN' : 'en-US',
        "publisher": { "@id": "https://mklexpress.com/#organization" }
    };

    return (
        <html lang={locale}>
            <body className={`${montserrat.variable} antialiased font-sans`}>
                <NextIntlClientProvider messages={messages}>
                    {children}
                </NextIntlClientProvider>
                <ChatbotWidget />
                {/* <Script
                    id="tawk-to"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
                            (function(){
                            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                            s1.async=true;
                            s1.src='https://embed.tawk.to/69fa034d294e951c3561b947/1jns9ppua';
                            s1.charset='UTF-8';
                            s1.setAttribute('crossorigin','*');
                            s0.parentNode.insertBefore(s1,s0);
                            })();
                        `,
                    }}
                /> */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
                />
            </body>
        </html>
    );
}
