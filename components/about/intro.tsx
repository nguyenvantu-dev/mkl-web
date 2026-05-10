'use client';

import { motion } from 'framer-motion';
import Image from "next/image";
import { Shield, Heart, Zap, Target } from 'lucide-react';
import { useTranslations } from 'next-intl';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } }
};

export function IntroSection() {
    const t = useTranslations('about');

    const flowItems = [
        {
            title: t('visionLabel'),
            desc: t('visionDesc'),
            icon: Target,
            color: "from-primary to-blue-400"
        },
        {
            title: t('value1Title'),
            desc: t('value1Desc'),
            icon: Shield,
            color: "from-blue-500 to-cyan-400"
        },
        {
            title: t('value2Title'),
            desc: t('value2Desc'),
            icon: Heart,
            color: "from-rose-500 to-pink-400"
        },
        {
            title: t('value3Title'),
            desc: t('value3Desc'),
            icon: Zap,
            color: "from-amber-500 to-orange-400"
        }
    ];

    return (
        <motion.section
            className="py-8 md:py-14 bg-white relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Decorative background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Subtle + pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230b1f3f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto mb-8 lg:mb-10">
                    <p className="text-primary font-bold tracking-wider mb-2 md:mb-3 uppercase text-xs md:text-sm">
                        {t('label')}
                    </p>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0b1f3f] mb-6">
                        {t('title')}
                    </h2>
                    <div className="w-20 h-1 bg-primary rounded mx-auto mb-6"></div>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        {t('description')}
                    </p>
                </motion.div>

                {/* Main Content: Image Left + Arc Flow Right — items-center to vertically center image */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

                    {/* Left: Image */}
                    <motion.div variants={itemVariants}>
                        <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/YEP%202025.jpg"
                                alt={t('teamAlt')}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                                <p className="font-bold text-xl drop-shadow-md">{t('companyName')}</p>
                                <p className="text-sm text-white/90 drop-shadow-sm">{t('companySlogan')}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Arc Process Flow */}
                    <div className="relative py-4">
                        {/* 
                            Simplified Arc Curve:
                            - SVG positioned behind the flow items only (no cross-column).
                            - Simple bulge right: M 0,0 Q 50,50 0,100.
                            - Aligns with standard left/mid/mid/left indentation pattern.
                        */}
                        <svg
                            className="absolute top-[2.5rem] bottom-[2.5rem] left-[0.5rem] w-24 h-[calc(100%-5rem)] z-0 hidden lg:block overflow-visible pointer-events-none"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M 0,0 Q 80,50 0,100"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="2"
                                strokeDasharray="4 4"
                                vectorEffect="non-scaling-stroke"
                            />
                        </svg>

                        <div className="space-y-8 relative z-10 lg:pl-12">
                            {flowItems.map((item, idx) => {
                                // Arc indentation: top & bottom flush, middle items pushed right
                                const isMiddle = idx === 1 || idx === 2;
                                const marginLeft = isMiddle ? 'lg:ml-16' : 'lg:ml-0';

                                return (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        className={`relative flex items-center gap-5 p-4 rounded-xl transition-all duration-300 group ${marginLeft}`}
                                    >
                                        {/* Connector Line to Curve */}
                                        <div className={`hidden lg:block absolute top-1/2 h-[2px] bg-gray-200 group-hover:bg-primary transition-colors origin-right
                                            ${isMiddle ? 'w-[50px] -left-[62px]' : 'w-[24px] -left-[36px]'} 
                                        `} />

                                        {/* Connector Dot on Curve */}
                                        <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 z-0 rounded-full bg-gray-200 group-hover:bg-primary transition-colors w-2.5 h-2.5
                                             ${isMiddle ? '-left-[66px]' : '-left-[40px]'}
                                        `} />

                                        {/* Step Icon — NO number badge */}
                                        <div className="relative flex-shrink-0">
                                            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.color} shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 z-10 relative`}>
                                                <item.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-[#0b1f3f] mb-1 group-hover:text-primary transition-colors">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
