'use client';

import { FadeIn } from "@/components/ui/motion/fade-in";
import { useEffect, useRef, useState, useCallback } from "react";
import { useTranslations } from 'next-intl';

// Simple counter using requestAnimationFrame instead of framer-motion useSpring
function Counter({ value, suffix = "" }: { value: number, suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [displayValue, setDisplayValue] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    const animateValue = useCallback((start: number, end: number, duration: number) => {
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.round(start + (end - start) * easeOutQuart);

            setDisplayValue(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
        if (hasAnimated) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setHasAnimated(true);
                    animateValue(0, value, 2500);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [value, hasAnimated, animateValue]);

    return <span ref={ref}>{displayValue.toLocaleString()}{suffix}</span>;
}

export function HistoryStats() {
    const t = useTranslations('about');

    const statsRow1 = [
        { label: t('statHeadquarters'), value: 2, suffix: "" },
        { label: t('statPartners'), value: 300, suffix: "+" },
        { label: t('statCountries'), value: 5, suffix: "" },
    ];

    const statsRow2 = [
        { label: t('statStaff'), value: 60, suffix: "" },
        { label: t('statContainers'), value: 10, suffix: "" },
        { label: t('statElectricVans'), value: 3, suffix: "" },
        { label: t('statVans'), value: 3, suffix: "" },
    ];

    return (
        <section className="py-12 md:py-20 bg-slate-900 text-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/3 rounded-full blur-[100px]" />
            </div>
            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
                    <FadeIn>
                        <p className="text-primary font-bold underline decoration-2 underline-offset-4 mb-3 md:mb-4 text-sm md:text-base">{t('historyLabel')}</p>
                        <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">{t('historyTitle')}</h2>
                        <p className="text-gray-300 leading-relaxed font-medium text-sm md:text-base">
                            {t('historyDesc')}
                        </p>
                    </FadeIn>
                </div>

                {/* Stats Grid - Designed to Pop */}
                <div className="max-w-6xl mx-auto">
                    {/* Row 1: The Big Numbers */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center mb-10 md:mb-16">
                        {statsRow1.map((stat, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <div className="flex flex-col items-center">
                                    <span className="text-5xl md:text-8xl font-bold text-white mb-2 leading-none tracking-tight">
                                        <Counter value={stat.value} suffix={stat.suffix} />
                                    </span>
                                    <span className="text-lg md:text-2xl font-semibold text-gray-400 mt-1 md:mt-2">{stat.label}</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    {/* Row 2: Supporting Numbers */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center text-white">
                        {statsRow2.map((stat, i) => (
                            <FadeIn key={i} delay={0.3 + (i * 0.1)}>
                                <div className="flex flex-col items-center">
                                    <span className="text-3xl md:text-6xl font-bold mb-2 leading-none">
                                        {stat.value < 10 ? `0${stat.value}` : <Counter value={stat.value} suffix={stat.suffix} />}
                                    </span>
                                    <span className="text-sm md:text-lg font-medium text-gray-500">{stat.label}</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
