'use client';

import { motion } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/ui/motion/fade-in";
import { ShieldCheck, Truck, MapPin, Headphones, Quote } from "lucide-react";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export function ValuePropSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const t = useTranslations('valueProp');
    const tc = useTranslations('common');

    const benefits = [
        { title: t('benefit1Title'), desc: t('benefit1Desc'), icon: ShieldCheck },
        { title: t('benefit2Title'), desc: t('benefit2Desc'), icon: Truck },
        { title: t('benefit3Title'), desc: t('benefit3Desc'), icon: MapPin },
        { title: t('benefit4Title'), desc: t('benefit4Desc'), icon: Headphones },
    ];

    return (
        <section ref={sectionRef} className="relative overflow-hidden">
            {/* ===== PART 1: CEO Quote Section with Parallax ===== */}
            <div className="relative py-16 md:py-20">
                {/* Parallax Background */}
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop)',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a6c]/90 via-[#1e4478]/85 to-[#2a5090]/80" />
                </div>

                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-32 h-32 border border-white/10 rounded-full opacity-50" />
                <div className="absolute bottom-20 right-20 w-48 h-48 border border-white/5 rounded-full opacity-30" />

                {/* Content */}
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
                            {/* Left: CEO Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-2"
                            >
                                <div className="relative">
                                    {/* Main image */}
                                    <div className="relative w-52 h-52 md:w-64 md:h-64 mx-auto lg:mx-0 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl z-10">
                                        <Image
                                            src="/images/about/8e3f2377-9a9c-42bb-bfae-cd34f94cb2ac.png"
                                            alt="Bùi Thị Mai Tuyết - Giám đốc"
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 208px, 256px"
                                        />
                                    </div>
                                    {/* Decorative frame - behind image for stacking effect */}
                                    <div className="absolute -top-3 -left-3 w-52 h-52 md:w-64 md:h-64 border-2 border-primary/40 rounded-2xl hidden lg:block z-0" />
                                    {/* Name badge */}
                                    <div className="mt-6 text-center lg:text-left">
                                        <p className="text-white font-bold text-lg">Bùi Thị Mai Tuyết</p>
                                        <p className="text-primary font-medium mt-2">{tc('director')}</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right: Quote */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="lg:col-span-3"
                            >
                                <div className="relative flex flex-col gap-8">
                                    {/* Quote icon */}
                                    <Quote className="w-12 h-12 md:w-16 md:h-16 text-primary/40" />

                                    {/* Main quote */}
                                    <blockquote className="text-xl md:text-2xl lg:text-3xl text-white font-medium leading-relaxed">
                                        <span className="text-primary">&ldquo;</span>
                                        {t('ceoQuote')}
                                        <span className="text-primary">&rdquo;</span>
                                    </blockquote>

                                    {/* Divider */}
                                    <div className="w-16 h-0.5 bg-primary/40 rounded" />

                                    {/* Sub description */}
                                    <p className="text-white/90 text-base md:text-lg leading-relaxed">
                                        {t('ceoDesc')}
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== PART 2: Benefits Cards ===== */}
            <div className="py-14 md:py-18 bg-[#1a3a6c] relative overflow-hidden">
                {/* Decorative background pattern */}
                <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                {/* Decorative blobs */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    {/* Header */}
                    <FadeIn>
                        <div className="text-center mb-10">
                            <span className="text-primary font-bold text-sm uppercase tracking-wider mb-3 block">
                                {t('commitmentLabel')}
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                                {t('commitmentTitle')} <br className="hidden sm:block" />
                                <span className="text-primary">{t('commitmentTitleHighlight')}</span>
                            </h2>
                            <p className="text-white/70 text-lg max-w-2xl mx-auto">
                                {t('commitmentDesc')}
                            </p>
                        </div>
                    </FadeIn>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {benefits.map((item, index) => (
                            <FadeIn key={index} delay={0.1 + (index * 0.1)} direction="up">
                                <div className="group h-full">
                                    <div className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/20 hover:border-primary/50 hover:bg-white/15 transition-all duration-300 h-full flex flex-col items-center text-center relative overflow-hidden group">
                                        {/* Icon */}
                                        <div className="relative z-10 w-16 h-16 md:w-18 md:h-18 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                                            <item.icon className="w-8 h-8" strokeWidth={1.5} />
                                        </div>

                                        {/* Title */}
                                        <h3 className="relative z-10 font-bold text-lg md:text-xl text-white uppercase whitespace-pre-line leading-tight mb-4">
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="relative z-10 text-sm md:text-base text-white/70">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    {/* Performance Metrics */}
                    <FadeIn delay={0.5}>
                        <div className="mt-12 max-w-3xl mx-auto">
                            <div className="relative rounded-2xl overflow-hidden">
                                {/* Animated gradient border effect */}
                                <div className="absolute -inset-[1px] bg-gradient-to-r from-cyan-500 via-blue-500 to-primary rounded-2xl opacity-70 blur-sm animate-pulse" />

                                <div className="relative bg-gradient-to-br from-[#0a1628] via-[#112240] to-[#0d1f3c] rounded-2xl p-6 md:p-8 overflow-hidden">
                                    {/* Decorative background elements */}
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/15 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

                                    {/* Grid pattern overlay */}
                                    <div
                                        className="absolute inset-0 opacity-[0.03]"
                                        style={{
                                            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                                            backgroundSize: '24px 24px',
                                        }}
                                    />

                                    {/* Top highlight line */}
                                    <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 relative z-10">
                                        {/* Metric 1 */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5 }}
                                            className="relative group/metric"
                                        >
                                            <div className="relative bg-white/[0.04] backdrop-blur-sm rounded-xl p-5 md:p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-500 overflow-hidden">
                                                {/* Hover glow */}
                                                <div className="absolute inset-0 opacity-0 group-hover/metric:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/5 rounded-xl" />

                                                {/* Icon + Label */}
                                                <div className="flex items-center gap-2.5 mb-3 relative z-10">
                                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center">
                                                        <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-blue-200/90 font-semibold text-xs uppercase tracking-wider">{t('metric1')}</span>
                                                </div>

                                                {/* Number */}
                                                <div className="relative z-10 mb-3">
                                                    <span className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent tracking-tight">
                                                        99
                                                    </span>
                                                    <span className="text-2xl md:text-3xl font-bold text-cyan-400 ml-1">%</span>
                                                </div>

                                                {/* Progress bar */}
                                                <div className="relative z-10">
                                                    <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden border border-white/5">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            whileInView={{ width: "99%" }}
                                                            viewport={{ once: true }}
                                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-400 relative shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                                                        >
                                                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_ease-in-out_infinite]" style={{ backgroundSize: '200% 100%' }} />
                                                        </motion.div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Metric 2 */}
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.15 }}
                                            className="relative group/metric"
                                        >
                                            <div className="relative bg-white/[0.04] backdrop-blur-sm rounded-xl p-5 md:p-6 border border-white/10 hover:border-primary/30 transition-all duration-500 overflow-hidden">
                                                {/* Hover glow */}
                                                <div className="absolute inset-0 opacity-0 group-hover/metric:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/5 rounded-xl" />

                                                {/* Icon + Label */}
                                                <div className="flex items-center gap-2.5 mb-3 relative z-10">
                                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/20 flex items-center justify-center">
                                                        <Truck className="w-4 h-4 text-primary" strokeWidth={2} />
                                                    </div>
                                                    <span className="text-blue-200/90 font-semibold text-xs uppercase tracking-wider">{t('metric2')}</span>
                                                </div>

                                                {/* Number */}
                                                <div className="relative z-10 mb-3">
                                                    <span className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-white via-blue-100 to-primary bg-clip-text text-transparent tracking-tight">
                                                        99.9
                                                    </span>
                                                    <span className="text-2xl md:text-3xl font-bold text-primary ml-1">%</span>
                                                </div>

                                                {/* Progress bar */}
                                                <div className="relative z-10">
                                                    <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden border border-white/5">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            whileInView={{ width: "99.9%" }}
                                                            viewport={{ once: true }}
                                                            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                                                            className="h-full rounded-full bg-gradient-to-r from-primary via-blue-400 to-primary relative shadow-[0_0_15px_rgba(0,173,239,0.5)]"
                                                        >
                                                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_ease-in-out_infinite]" style={{ backgroundSize: '200% 100%' }} />
                                                        </motion.div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Vertical divider for desktop */}
                                    <div className="hidden md:block absolute top-[15%] bottom-[15%] left-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent z-10" />

                                    {/* Safety Badge */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.3 }}
                                        className="relative z-10 mt-5"
                                    >
                                        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-primary/10 border border-white/10 p-3.5 md:p-4 flex items-center justify-center gap-3 group/badge hover:border-cyan-400/30 transition-all duration-300">
                                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 group-hover/badge:via-cyan-500/10 transition-colors duration-500" />

                                            <div className="relative">
                                                <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-md animate-pulse" />
                                                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full p-2 shadow-lg shadow-cyan-500/30">
                                                    <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2} />
                                                </div>
                                            </div>

                                            <span className="relative z-10 font-bold text-white text-base tracking-tight">{t('safetyBadge')}</span>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
