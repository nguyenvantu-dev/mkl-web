'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone, FileCheck, Truck, MapPin, CheckCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }
    }
};

const stepVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }
    }
};

const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
        scaleX: 1,
        transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const, delay: 0.3 }
    }
};

export function ProcessSteps() {
    const t = useTranslations('servicesPage');

    const steps = [
        {
            number: "01",
            title: t('step1Title'),
            desc: t('step1Desc'),
            icon: Phone
        },
        {
            number: "02",
            title: t('step2Title'),
            desc: t('step2Desc'),
            icon: FileCheck
        },
        {
            number: "03",
            title: t('step3Title'),
            desc: t('step3Desc'),
            icon: Truck
        },
        {
            number: "04",
            title: t('step4Title'),
            desc: t('step4Desc'),
            icon: MapPin
        },
        {
            number: "05",
            title: t('step5Title'),
            desc: t('step5Desc'),
            icon: CheckCircle
        }
    ];

    return (
        <motion.section
            className="py-12 md:py-16 bg-[#0b1f3f] overflow-hidden relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            {/* Background decorative */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div className="text-center mb-10 md:mb-14" variants={headerVariants}>
                    <span className="text-primary font-bold text-sm uppercase tracking-wider mb-2 block">
                        {t('processLabel')}
                    </span>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                        {t('processTitle')} <span className="text-primary">{t('processTitleHighlight')}</span>
                    </h2>
                    <p className="text-white/70 mt-3 max-w-2xl mx-auto">
                        {t('processDesc')}
                    </p>
                </motion.div>

                {/* Horizontal Timeline */}
                <div className="relative">
                    {/* Timeline Line - Desktop only */}
                    <motion.div
                        className="absolute top-16 left-0 right-0 h-0.5 bg-white/20 hidden lg:block"
                        variants={lineVariants}
                        style={{ originX: 0 }}
                    >
                        {/* Dashed overlay */}
                        <div className="absolute inset-0 border-t-2 border-dashed border-primary/30" />
                    </motion.div>

                    {/* Steps Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                variants={stepVariants}
                                className="relative group"
                            >
                                {/* Step Card */}
                                <div className="flex flex-col items-center text-center">
                                    {/* Number Circle with floating effect */}
                                    <motion.div
                                        className="relative z-10 mb-4"
                                        whileHover={{ y: -4 }}
                                        transition={{ duration: 0.3, ease: 'easeOut' }}
                                    >
                                        <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border-2 transition-all duration-300 ${index === 2
                                            ? 'bg-primary text-white border-primary scale-110'
                                            : 'bg-white/10 text-primary border-primary/30 group-hover:border-primary group-hover:bg-primary/20'
                                            }`}>
                                            <step.icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                                        </div>
                                        {/* Step number badge */}
                                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#0b1f3f] text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {step.number}
                                        </div>
                                    </motion.div>

                                    {/* Arrow connector - desktop only */}
                                    {index < steps.length - 1 && (
                                        <motion.div
                                            className="absolute top-8 -right-3 hidden lg:block text-primary/50 z-20"
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.5 + index * 0.15, duration: 0.3 }}
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </motion.div>
                                    )}

                                    {/* Content */}
                                    <div className="mt-2">
                                        <h3 className={`font-bold text-sm md:text-base mb-1 transition-colors ${index === 2 ? 'text-primary' : 'text-white group-hover:text-primary'
                                            }`}>
                                            {step.title}
                                        </h3>
                                        <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
