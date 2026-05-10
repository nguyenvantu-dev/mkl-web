'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Package, Route, Handshake } from 'lucide-react';
import { useTranslations } from 'next-intl';

// Counter component with intersection observer
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [displayValue, setDisplayValue] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    const animateValue = useCallback((start: number, end: number, duration: number) => {
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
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
                    animateValue(0, value, 2000);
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

export function StatsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const t = useTranslations('stats');

    const stats = [
        {
            value: 10000,
            suffix: '',
            label: t('ordersDelivered'),
            icon: Package,
            color: 'from-blue-500 to-cyan-400'
        },
        {
            value: 1,
            suffix: t('kmSuffix'),
            label: t('kmTraveled'),
            icon: Route,
            color: 'from-amber-500 to-orange-400'
        },
        {
            value: 300,
            suffix: '',
            label: t('strategicPartners'),
            icon: Handshake,
            color: 'from-emerald-500 to-teal-400'
        }
    ];

    return (
        <section
            ref={sectionRef}
            className="relative py-12 md:py-16 overflow-hidden isolate"
        >
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(135deg, #0b1f3f 0%, #132d5e 40%, #1a365d 70%, #0f2847 100%)',
                    }}
                />
                {/* Subtle + pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 md:mb-10"
                >
                    <p className="text-primary font-bold tracking-wider mb-2 uppercase text-sm">
                        {t('label')}
                    </p>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                        {t('title')} <span className="text-primary">{t('titleHighlight')}</span>
                    </h2>
                </motion.div>

                {/* Stats Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group"
                        >
                            {/* Glassmorphism Card */}
                            <div className="relative bg-white/10 backdrop-blur-lg rounded-xl p-5 md:p-6 border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/30">
                                {/* Gradient glow on hover */}
                                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${stat.color} rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`} />

                                {/* Icon */}
                                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} mb-4 shadow-lg`}>
                                    <stat.icon className="w-5 h-5 text-white" />
                                </div>

                                {/* Number */}
                                <p className="text-3xl md:text-4xl font-bold text-white mb-2">
                                    +<Counter value={stat.value} suffix={stat.suffix} />
                                </p>

                                {/* Label */}
                                <p className="text-white/70 font-medium uppercase tracking-wider text-sm">
                                    {stat.label}
                                </p>

                                {/* Bottom accent line */}
                                <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${stat.color} transition-all duration-500 group-hover:w-full`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
