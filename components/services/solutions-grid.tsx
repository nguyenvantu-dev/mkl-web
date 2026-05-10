'use client';

import { Button } from "@/components/ui/button";
import { useTranslations } from 'next-intl';

export function SolutionsGrid() {
    const t = useTranslations('servicesPage');
    const tc = useTranslations('common');

    const solutions = [
        {
            title: t('solution1Title'),
            desc: t('solution1Desc'),
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/%E1%BA%A2nh.jpg"
        },
        {
            title: t('solution2Title'),
            desc: t('solution2Desc'),
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/%E1%BA%A2nh%20.jpg"
        },
        {
            title: t('solution3Title'),
            desc: t('solution3Desc'),
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/ad09b544-e851-4140-803c-3b0bbfa77356.jpg"
        },
        {
            title: t('solution4Title'),
            desc: t('solution4Desc'),
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/NhieuXe.jpg"
        }
    ];

    return (
        <section className="bg-white pb-20 pt-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column - 1/3 */}
                    <div className="lg:col-span-1 space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                            {t('solutionsTitle')}
                        </h2>
                        <p className="text-gray-600">
                            {t('solutionsDesc')}
                        </p>
                        <Button asChild variant="outline" className="rounded-full px-8 h-12 border-2 uppercase font-bold text-gray-900 border-gray-900 hover:bg-gray-100 mt-4">
                            <a href="https://m.me/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer">
                                {tc('contactConsult')}
                            </a>
                        </Button>
                    </div>

                    {/* Right Column - 2/3 (Grid 2x2) */}
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {solutions.map((item, index) => (
                            <div key={index} className="group relative overflow-hidden rounded-lg p-8 flex flex-col items-center justify-center text-center min-h-[240px] cursor-pointer shadow-lg">
                                {/* Background Image */}
                                <div 
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                
                                {/* Overlay Gradient - Blue to Transparent or Solid */}
                                <div className="absolute inset-0 bg-[#0b1f3f]/70 transition-all duration-300 "></div>
                                
                                {/* Content */}
                                <div className="relative z-10 text-white">
                                    <h3 className="font-bold text-xl uppercase mb-4 leading-tight">{item.title}</h3>
                                    <p className="text-gray-300 text-sm group-hover:text-white/90 transition-colors duration-300">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
