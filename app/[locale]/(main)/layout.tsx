import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { setRequestLocale } from 'next-intl/server';

export default async function MainLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}
