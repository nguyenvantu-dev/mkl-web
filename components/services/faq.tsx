'use client';

import { Button } from "@/components/ui/button";
import { useTranslations } from 'next-intl';

export function FAQSection() {
    const t = useTranslations('servicesPage');
    const tc = useTranslations('common');

    const faqs = [
        {
            q: t('faq1Q'),
            a: t('faq1A')
        },
        {
            q: t('faq2Q'),
            a: t('faq2A')
        },
        {
            q: t('faq3Q'),
            a: t('faq3A')
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-1">
                        <h2 className="text-2xl font-bold text-gray-900">{t('faqTitle')}</h2>
                    </div>
                    <div className="md:col-span-2 space-y-8">
                        {faqs.map((item, index) => (
                            <div key={index} className="space-y-2">
                                <h3 className="font-bold text-gray-900 text-lg flex gap-2">
                                    <span className="text-primary">➤</span> {item.q}
                                </h3>
                                <p className="text-gray-600 pl-6">{item.a}</p>
                            </div>
                        ))}

                        <div className="pt-8">
                            <Button asChild variant="outline" size="lg" className="rounded-full px-12 h-14 border-2 border-gray-900 bg-white text-gray-900 hover:bg-gray-100 uppercase font-bold tracking-wider">
                                <a href="https://m.me/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer">
                                    {tc('getAQuote')}
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
