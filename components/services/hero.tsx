'use client';

import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function TransportHero() {
    const t = useTranslations('servicesPage');
    const tc = useTranslations('common');

    return (
        <section className="relative py-16 md:py-24 text-center overflow-hidden">
            {/* Background with subtle pattern */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4f8] to-white">
                {/* Decorative pattern */}
                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230b1f3f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                {/* Decorative blobs */}
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0b1f3f] mb-6 leading-tight">
                        {t('heroTitle')}
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                    className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto"
                >
                    {t('heroDesc')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
                >
                    <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="rounded-full px-10 md:px-12 h-12 md:h-14 text-sm md:text-base font-bold uppercase tracking-wider border-2 border-primary bg-white text-primary hover:bg-primary/10 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                        <a href="https://m.me/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer">
                            {tc('getAQuote')}
                        </a>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
