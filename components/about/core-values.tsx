'use client';

import { useTranslations } from 'next-intl';

export function CoreValues() {
    const t = useTranslations('about');

    const values = [
        {
            title: t('value1Title'),
            description: t('value1Desc')
        },
        {
            title: t('value2Title'),
            description: t('value2Desc')
        },
        {
            title: t('value3Title'),
            description: t('value3Desc')
        }
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 uppercase">{t('coreValuesTitle')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((item, index) => (
                        <div key={index} className="bg-white p-8 border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold text-primary mb-4">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
