'use client';

import { Clock, Shield, DollarSign, Headphones } from "lucide-react";
import { FadeIn } from "@/components/ui/motion/fade-in";
import { useTranslations } from 'next-intl';

export function CommitmentsAndTrust() {
    const t = useTranslations('servicesPage');

    const commitments = [
        {
            icon: Clock,
            title: t('commitment1Title'),
            desc: t('commitment1Desc'),
            color: "text-blue-500",
            bgColor: "bg-blue-50",
            borderColor: "border-blue-100"
        },
        {
            icon: Shield,
            title: t('commitment2Title'),
            desc: t('commitment2Desc'),
            color: "text-green-500",
            bgColor: "bg-green-50",
            borderColor: "border-green-100"
        },
        {
            icon: DollarSign,
            title: t('commitment3Title'),
            desc: t('commitment3Desc'),
            color: "text-amber-500",
            bgColor: "bg-amber-50",
            borderColor: "border-amber-100"
        },
        {
            icon: Headphones,
            title: t('commitment4Title'),
            desc: t('commitment4Desc'),
            color: "text-purple-500",
            bgColor: "bg-purple-50",
            borderColor: "border-purple-100"
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <FadeIn>
                    <div className="text-center mb-16">
                        <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 block">{t('commitmentsLabel')}</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('commitmentsTitle')}</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            {t('commitmentsDesc')}
                        </p>
                    </div>
                </FadeIn>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {commitments.map((item, index) => (
                        <FadeIn key={index} delay={0.1 * index}>
                            <div className={`bg-white rounded-2xl p-6 border ${item.borderColor} shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group h-full`}>
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-xl ${item.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                    <item.icon className={`w-7 h-7 ${item.color}`} strokeWidth={1.5} />
                                </div>

                                {/* Content */}
                                <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
