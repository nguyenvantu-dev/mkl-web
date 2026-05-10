'use client';

import { ShieldCheck, UserCog, Workflow } from "lucide-react";
import { FadeIn } from "@/components/ui/motion/fade-in";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export function WhyChooseUs() {
    const t = useTranslations('whyChooseUs');
    const features = [
        {
            title: t('feature1Title'),
            desc: t('feature1Desc'),
            icon: Workflow
        },
        {
            title: t('feature2Title'),
            desc: t('feature2Desc'),
            icon: ShieldCheck
        },
        {
            title: t('feature3Title'),
            desc: t('feature3Desc'),
            icon: UserCog
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white relative">
            <div className="container mx-auto px-4 relative z-10">
                {/* ========== SUB-SECTION 1: Intro + Image ========== */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-12 lg:mb-24">
                    {/* Left: Title + Description */}
                    <FadeIn>
                        <div className="text-center lg:text-left">
                            <p className="text-primary font-bold tracking-wider mb-2 md:mb-3 uppercase text-xs md:text-sm">{t('label')}</p>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                                {t('title')} <br className="hidden md:block" />
                                <span className="text-primary">{t('titleHighlight')}</span> {t('titleEnd')}
                            </h2>
                            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                {t('description')}
                            </p>
                        </div>
                    </FadeIn>

                    {/* Right: Image */}
                    <FadeIn direction="left" delay={0.2}>
                        <div className="relative h-60 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl mt-6 lg:mt-0">
                            <Image
                                src="https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/%E1%BA%A2nh%20(2).jpg"
                                alt={t('imageAlt')}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                        </div>
                    </FadeIn>
                </div>

                {/* ========== SUB-SECTION 2: Arc Process Flow ========== */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
                    {/* Left: Image (Smaller Height) */}
                    <FadeIn direction="right">
                        <div className="relative h-[350px] lg:h-[450px] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                                alt={t('imageAlt2')}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                            {/* Overlay content regarding fleet/capacity if needed */}
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <p className="font-bold text-lg mb-1">{t('feature1Title')}</p>
                                <p className="text-sm text-white/80">{t('feature1Desc')}</p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Right: Arc Process Flow */}
                    <div className="relative pl-0 lg:pl-[4.5rem] py-4 lg:py-12">
                        {/* Curved Dashed Line Background - The "Arc" */}
                        {/* 
                            Corrected SVG usage:
                            - Added viewBox="0 0 100 100" and preserveAspectRatio="none" to stretch correctly.
                            - Used absolute coordinates 0->100 range instead of percentages in 'd'.
                            - Path logic: Starts at left edge (0,0), curves out to right (50,50), comes back to left (0,100).
                        */}
                        <svg
                            className="absolute top-[4.5rem] bottom-[4.5rem] left-[1.8rem] w-32 h-[calc(100%-9rem)] z-0 hidden lg:block overflow-visible pointer-events-none"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M 0,0 Q 50,50 0,100"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="2"
                                strokeDasharray="4 4"
                                vectorEffect="non-scaling-stroke"
                            />
                        </svg>

                        <div className="space-y-12 relative z-10">
                            {features.map((item, idx) => {
                                // Calculate position for arc effect (indentation)
                                const isMiddle = idx === 1;
                                // Increase indentation for middle item to meet the arc curve apex
                                const marginLeft = isMiddle ? 'lg:ml-24' : 'lg:ml-0';

                                return (
                                    <FadeIn key={idx} delay={0.2 + (idx * 0.15)} direction="left">
                                        <div className={`relative flex items-center gap-5 p-5 rounded-xl border border-transparent transition-all duration-300 group ${marginLeft}`}>
                                            {/* Connector Line to Curve (Desktop) */}
                                            {/* 
                                                Adjusted lengths to match the visual curve spacing.
                                                Middle item: Needs longer connector to reach the apex of the curve.
                                            */}
                                            <div className={`hidden lg:block absolute top-1/2 -left-[30px] h-[2px] bg-gray-200 group-hover:bg-primary transition-colors origin-right
                                                ${isMiddle ? 'w-[70px] -left-[96px]' : 'w-[20px]'} 
                                            `} />

                                            {/* Connector Dot on Curve */}
                                            <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 z-0 rounded-full bg-gray-200 group-hover:bg-primary transition-colors w-2.5 h-2.5
                                                 ${isMiddle ? '-left-[100px]' : '-left-[34px]'}
                                            `} />

                                            {/* Step Icon */}
                                            <div className="relative flex-shrink-0">
                                                <div className="w-16 h-16 rounded-full bg-white border-2 border-primary/20 shadow-md flex items-center justify-center group-hover:border-primary group-hover:scale-105 transition-all duration-300 z-10 relative">
                                                    <item.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                                                </div>

                                                {/* Number Badge - More prominent */}
                                                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center border-2 border-white shadow-sm z-20">
                                                    0{idx + 1}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                                                    {item.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </FadeIn>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
