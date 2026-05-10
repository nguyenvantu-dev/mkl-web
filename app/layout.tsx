import "./globals.css";
import Script from "next/script";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            {/* Google Analytics */}
            <Script
                async
                src="https://www.googletagmanager.com/gtag/js?id=G-B9SMLG166T"
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-B9SMLG166T');
                `}
            </Script>
            {children}
        </>
    );
}
