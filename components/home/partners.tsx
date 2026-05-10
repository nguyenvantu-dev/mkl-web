'use client';

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from 'next-intl';

// Partner Data - duplicated for infinite scroll effect
const partnersData = [
    { name: "EMS", logo: "/partner-logo/ems.jpg" },
    { name: "Viettel Post", logo: "/partner-logo/viettel.jpg" },
    { name: "Vietnam Airlines", logo: "/partner-logo/Vietnam-Airlines.webp" },
    { name: "Bamboo Airways", logo: "/partner-logo/Bamboo-Airways.webp" },
    { name: "Vietjetair", logo: "/partner-logo/Vietjet-Air.png" },
    { name: "Jetstar", logo: "/partner-logo/Jetstar-Airway.png" },
    { name: "ONE", logo: "/partner-logo/ONE.jpg" },
    { name: "CMA CGM", logo: "/partner-logo/CMA-CGM.png" },
    { name: "MAERSK", logo: "/partner-logo/Maersk.jpeg" },
    { name: "COSCO Shipping", logo: "/partner-logo/Cosco-Shipping.jpg" },
    { name: "GB Global Trade", logo: "/partner-logo/GB.png" },
];

export function PartnersSection() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('partners');

    // Auto scroll effect
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationId: number;
        let scrollPos = 0;
        const speed = 0.5;

        const animate = () => {
            scrollPos += speed;
            if (scrollPos >= scrollContainer.scrollWidth / 2) {
                scrollPos = 0;
            }
            scrollContainer.scrollLeft = scrollPos;
            animationId = requestAnimationFrame(animate);
        };

        // Start animation after a short delay
        const timeout = setTimeout(() => {
            animationId = requestAnimationFrame(animate);
        }, 1000);

        // Pause on hover
        const handleMouseEnter = () => cancelAnimationFrame(animationId);
        const handleMouseLeave = () => {
            animationId = requestAnimationFrame(animate);
        };

        scrollContainer.addEventListener('mouseenter', handleMouseEnter);
        scrollContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            clearTimeout(timeout);
            cancelAnimationFrame(animationId);
            scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
            scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    // Duplicate partners for seamless loop
    const duplicatedPartners = [...partnersData, ...partnersData];

    return (
        <section className="pt-12 md:pt-16 pb-16 md:pb-24 bg-[#f0f4f8] relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230b1f3f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-bold text-sm uppercase tracking-wider mb-3 block">
                        {t('label')}
                    </span>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0b1f3f]">
                        {t('title')} <span className="text-primary">{t('titleHighlight')}</span>
                    </h2>
                    <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                        {t('subtitle')}
                    </p>
                </motion.div>

                {/* Partners Marquee/Carousel */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                >
                    {/* Gradient overlays for fade effect */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f0f4f8] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f0f4f8] to-transparent z-10 pointer-events-none" />

                    {/* Scrolling container */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 md:gap-8 overflow-x-hidden py-4"
                        style={{ scrollBehavior: 'auto' }}
                    >
                        {duplicatedPartners.map((partner, index) => (
                            <PartnerCard key={`${partner.name}-${index}`} partner={partner} />
                        ))}
                    </div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 pt-10 border-t border-gray-200"
                >
                    <div className="grid grid-cols-3 gap-6 text-center max-w-3xl mx-auto">
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-primary">300+</p>
                            <p className="text-sm text-gray-600 mt-1">{t('strategicPartners')}</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-primary">34</p>
                            <p className="text-sm text-gray-600 mt-1">{t('provinceCoverage')}</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-primary">24/7</p>
                            <p className="text-sm text-gray-600 mt-1">{t('customerSupport')}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function PartnerCard({ partner }: { partner: { name: string; logo: string } }) {
    return (
        <div className="flex-shrink-0 group">
            <div className="w-28 h-28 md:w-36 md:h-36 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center p-5 border border-gray-100 hover:border-primary/30 group-hover:-translate-y-2">
                <div className="relative w-full h-full">
                    <Image
                        src={partner.logo}
                        alt={partner.name}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 768px) 112px, 144px"
                    />
                </div>
            </div>
            {/* Partner name below */}
            <p className="text-center text-xs md:text-sm text-gray-500 mt-3 font-medium group-hover:text-primary transition-colors">
                {partner.name}
            </p>
        </div>
    );
}
