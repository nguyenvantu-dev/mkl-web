'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Article } from '@/types/article';

interface ArticleDetailProps {
    article: Article;
    relatedArticles: Article[];
}

export function ArticleDetail({ article, relatedArticles }: ArticleDetailProps) {
    const t = useTranslations('newsPage');
    const locale = useLocale();

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const handleShare = async () => {
        if (typeof navigator !== 'undefined') {
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: article.title,
                        url: window.location.href,
                    });
                } catch {
                    // User cancelled
                }
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert(t('linkCopied'));
            }
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 lg:py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            href="/tin-tuc"
                            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            {t('backToNews')}
                        </Link>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-gray-400">
                            <span className="flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                {formatDate(article.createdAt)}
                            </span>
                            <span className="flex items-center gap-2">
                                <User className="w-5 h-5" />
                                {article.author}
                            </span>
                            <button
                                onClick={handleShare}
                                className="flex items-center gap-2 hover:text-white transition-colors"
                            >
                                <Share2 className="w-5 h-5" />
                                {t('share')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Thumbnail */}
            {article.thumbnail && (
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <Image
                            src={article.thumbnail}
                            alt={article.title}
                            width={1200}
                            height={675}
                            className="w-full aspect-video object-cover"
                            priority
                        />
                    </motion.div>
                </div>
            )}

            {/* Content */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="article-content"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />
            </article>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
                <section className="bg-gray-50 py-16 lg:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">
                            {t('relatedArticles')}
                        </h2>
                        <div className="grid gap-6 md:grid-cols-3">
                            {relatedArticles.map((related) => (
                                <Link
                                    key={related.id}
                                    href={`/tin-tuc/${related.slug}`}
                                    className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all"
                                >
                                    <div className="aspect-video overflow-hidden bg-gray-100">
                                        {related.thumbnail ? (
                                            <Image
                                                src={related.thumbnail}
                                                alt={related.title}
                                                width={300}
                                                height={170}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-50">
                                                <span className="text-4xl font-bold text-blue-200">
                                                    {related.title.charAt(0)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-[#00ADEF] transition-colors">
                                            {related.title}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
