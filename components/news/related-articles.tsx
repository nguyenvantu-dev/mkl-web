import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/types/article';
import { getTranslations } from 'next-intl/server';

interface RelatedArticlesSectionProps {
    articles: Article[];
}

export async function RelatedArticlesSection({ articles }: RelatedArticlesSectionProps) {
    const t = await getTranslations('newsPage');

    if (articles.length === 0) return null;

    return (
        <section className="bg-gray-50 py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">
                    {t('relatedArticles')}
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {articles.map((related) => (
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
    );
}
