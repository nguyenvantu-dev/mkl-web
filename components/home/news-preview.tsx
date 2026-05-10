'use client';

import Link from 'next/link';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Article } from '@/types/article';
import { useTranslations, useLocale } from 'next-intl';

interface NewsPreviewProps {
    articles: Article[];
}

export function NewsPreviewSection({ articles }: NewsPreviewProps) {
    const t = useTranslations('newsPreview');
    const locale = useLocale();
    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    // Take only the first 4 articles - 1 main + 3 smaller
    const previewArticles = articles.slice(0, 4);
    const mainArticle = previewArticles[0];
    const sideArticles = previewArticles.slice(1, 4);

    if (previewArticles.length === 0) {
        return null;
    }

    return (
        <section className="relative py-10 md:py-16 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
            <div
                className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: `radial-gradient(circle, #00adef 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                }}
            />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-8 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider mb-4 px-4 py-2 rounded-full border border-primary/20"
                    >
                        <Newspaper className="w-4 h-4" />
                        {t('label')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
                    >
                        {t('title')}
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 64 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="h-1 bg-gradient-to-r from-primary to-cyan-400 rounded-full mx-auto mb-4"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg"
                    >
                        {t('subtitle')}
                    </motion.p>
                </div>

                {/* Articles Layout: 1 Main + 3 Side */}
                <div className="grid gap-4 md:gap-5 lg:grid-cols-5 lg:grid-rows-3 mb-10">
                    {/* Main Article - Left Side, spans all 3 rows */}
                    {mainArticle && (
                        <motion.article
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="lg:col-span-2 lg:row-span-3 group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/80 hover:border-primary/20"
                        >
                            <Link href={`/tin-tuc/${mainArticle.slug}`} className="flex flex-col h-full">
                                {/* Thumbnail - fills remaining space */}
                                <div className="relative flex-1 min-h-[220px] overflow-hidden bg-gray-100">
                                    {mainArticle.thumbnail ? (
                                        <Image
                                            src={mainArticle.thumbnail}
                                            alt={mainArticle.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-50">
                                            <span className="text-7xl font-bold text-blue-200">
                                                {mainArticle.title.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                    {/* Gradient overlay at bottom */}
                                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent" />
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="flex items-center gap-2.5 mb-3">
                                        {mainArticle.articleType && (
                                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${mainArticle.articleType === 'MKL' ? 'bg-primary/10 text-primary' : 'bg-amber-100 text-amber-700'}`}>
                                                {mainArticle.articleType === 'MKL' ? t('mklNews') : t('industryNews')}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1.5 text-sm text-gray-400">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {formatDate(mainArticle.createdAt)}
                                        </span>
                                    </div>

                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                        {mainArticle.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                                        {mainArticle.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                                            {t('readMore')} <ArrowRight className="w-4 h-4" />
                                        </div>
                                        {mainArticle.author && (
                                            <span className="text-xs text-gray-400">{mainArticle.author}</span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    )}

                    {/* Side Articles - Right Side, each takes 1 row */}
                    {sideArticles.map((article, index) => (
                        <motion.article
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="lg:col-span-3 group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100/80 hover:border-primary/20"
                        >
                            <Link href={`/tin-tuc/${article.slug}`} className="flex flex-row h-full">
                                {/* Thumbnail */}
                                <div className="relative w-36 md:w-44 flex-shrink-0 overflow-hidden bg-gray-100">
                                    {article.thumbnail ? (
                                        <Image
                                            src={article.thumbnail}
                                            alt={article.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="176px"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-50">
                                            <span className="text-3xl font-bold text-blue-200">
                                                {article.title.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-4 flex flex-col justify-between flex-1">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            {article.articleType && (
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${article.articleType === 'MKL' ? 'bg-primary/10 text-primary' : 'bg-amber-100 text-amber-700'}`}>
                                                    {article.articleType === 'MKL' ? t('mklNews') : t('industryNews')}
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1 text-xs text-gray-400">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {formatDate(article.createdAt)}
                                            </span>
                                        </div>

                                        <h3 className="text-base md:text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors duration-300 mb-1">
                                            {article.title}
                                        </h3>

                                        {article.excerpt && (
                                            <p className="text-sm text-gray-500 line-clamp-1 md:line-clamp-2">
                                                {article.excerpt}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-2 inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                                        {t('readMore')} <ArrowRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                >
                    <Link
                        href="/tin-tuc"
                        className="group/btn inline-flex items-center gap-2.5 bg-gradient-to-r from-primary to-cyan-500 hover:from-primary/90 hover:to-cyan-500/90 text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:gap-3.5"
                    >
                        {t('viewAllNews')}
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
