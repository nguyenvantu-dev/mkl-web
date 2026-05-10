'use client';

import { FadeIn } from "@/components/ui/motion/fade-in";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export function CEOQuote() {
    const t = useTranslations('about');
    const tc = useTranslations('common');

    return (
        <section className="py-12 md:py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -left-20 w-[350px] h-[350px] bg-blue-200/15 rounded-full blur-3xl" />
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #0b2a4e 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            </div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                    {/* Left: CEO Image with decorative square */}
                    <FadeIn direction="right">
                        <div className="relative">
                            <div className="relative h-[350px] w-full rounded-lg overflow-hidden shadow-xl z-10">
                                <Image
                                    src="https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/MINH%20KH%E1%BA%A2I%20LOGISTIC%20%26%20C%C3%94NG%20VI%C3%8AN%20LOGISTICS%20VIETTEL%20L%E1%BA%A0NG%20S%C6%A0N%20B%C3%80N%20GIAO%20%C4%90%E1%BB%98I%20XE%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C%203.jpg"
                                    alt="Giám đốc Minh Khải Logistic"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative square below image */}
                            <div className="absolute -bottom-6 -right-6 w-40 h-40 border-2 border-primary/30 rounded-lg z-0" />
                        </div>
                    </FadeIn>

                    {/* Right: Quote */}
                    <div>
                        <FadeIn delay={0.2} direction="left">
                            <blockquote className="text-xl md:text-2xl font-bold text-gray-900 leading-relaxed border-l-4 border-primary pl-6 py-3 mb-8 md:mb-10">
                                {"\u201C"}{t('ceoQuote')}{"\u201D"}
                            </blockquote>
                            <p className="text-gray-600 italic text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                                {t('ceoDesc')}
                            </p>
                            <div className="pt-4 border-t border-gray-200">
                                <p className="text-lg font-bold text-gray-900">Bùi Thị Mai Tuyết</p>
                                <p className="text-gray-500">{tc('director')}</p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
}
