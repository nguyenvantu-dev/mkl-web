'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useArticles } from '@/hooks/use-articles';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import {
    Plus,
    Edit3,
    Trash2,
    LogOut,
    Eye,
    EyeOff,
    FileText,
    Calendar,
    Newspaper
} from 'lucide-react';
import Image from 'next/image';

export default function AdminArticlesPage() {
    const { articles, deleteArticle, isLoading, refreshArticles } = useArticles();
    const { logout } = useAuth();
    const router = useRouter();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    // Refresh articles when component mounts or when navigating back
    useEffect(() => {
        refreshArticles();
    }, [refreshArticles]);

    const handleDelete = async (id: string) => {
        if (!confirm('Bạn có chắc muốn xóa bài viết này?')) return;
        setDeletingId(id);
        await new Promise(r => setTimeout(r, 300));
        deleteArticle(id);
        setDeletingId(null);
    };

    const handleLogout = () => {
        logout();
        router.push('/admin/login');
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <Image
                                src="/logo/logo.png"
                                alt="MKL"
                                width={40}
                                height={40}
                                className="object-contain"
                            />
                            <div className="flex flex-col">
                                <h1 className="text-lg font-bold text-[#0b1f3f] leading-none">MINH KHAI</h1>
                                <p className="text-[10px] text-gray-500 font-bold tracking-[0.1em] uppercase">Logistic</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                href="/admin/tin-tuc"
                                className="text-[#00ADEF] text-sm font-medium"
                            >
                                Tin tức
                            </Link>
                            <Link
                                href="/admin/lien-he"
                                className="text-gray-600 hover:text-[#0b1f3f] text-sm font-medium"
                            >
                                Liên hệ
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#0b1f3f] hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Đăng xuất</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Actions Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-[#0b1f3f]">Danh sách bài viết</h2>
                        <p className="text-gray-500 mt-1">
                            {articles.length} bài viết
                        </p>
                    </div>
                    <Link
                        href="/admin/tin-tuc/new"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#00ADEF] text-white font-semibold rounded-xl hover:bg-[#008bc0] transition-all shadow-lg shadow-blue-200"
                    >
                        <Plus className="w-5 h-5" />
                        Tạo bài viết mới
                    </Link>
                </div>

                {/* Articles List */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-8 h-8 border-4 border-[#00ADEF] border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : articles.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">
                            Chưa có bài viết nào
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Bắt đầu bằng cách tạo bài viết đầu tiên
                        </p>
                        <Link
                            href="/admin/tin-tuc/new"
                            className="inline-flex items-center gap-2 px-5 py-3 bg-[#00ADEF] text-white font-semibold rounded-xl hover:bg-[#008bc0] transition-all shadow-lg shadow-blue-200"
                        >
                            <Plus className="w-5 h-5" />
                            Tạo bài viết
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {articles.map((article) => (
                            <div
                                key={article.id}
                                className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:border-[#00ADEF]/30 hover:shadow-md transition-all group cursor-pointer"
                            >
                                <div className="flex flex-col sm:flex-row gap-4">
                                    {/* Thumbnail */}
                                    {article.thumbnail && (
                                        <div className="w-full sm:w-32 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 relative">
                                            <Image
                                                src={article.thumbnail}
                                                alt={article.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    {article.published ? (
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full border border-green-200">
                                                            <Eye className="w-3 h-3" />
                                                            Công khai
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full border border-gray-200">
                                                            <EyeOff className="w-3 h-3" />
                                                            Nháp
                                                        </span>
                                                    )}
                                                    {article.articleType === 'MKL' ? (
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full border border-blue-200">
                                                            <Newspaper className="w-3 h-3" />
                                                            MKL
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-600 text-xs rounded-full border border-amber-200">
                                                            <Newspaper className="w-3 h-3" />
                                                            Ngành
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-lg font-semibold text-[#0b1f3f] truncate mb-2">
                                                    {article.title}
                                                </h3>
                                                <p className="text-gray-500 text-sm line-clamp-2 mb-3">
                                                    {article.excerpt}
                                                </p>
                                                <div className="flex items-center gap-4 text-xs text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-3 h-3" />
                                                        {formatDate(article.createdAt)}
                                                    </span>
                                                    <span>•</span>
                                                    <span>{article.author}</span>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link
                                                    href={`/admin/tin-tuc/edit/${article.id}`}
                                                    className="p-2 text-gray-400 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                                    title="Chỉnh sửa"
                                                >
                                                    <Edit3 className="w-5 h-5" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(article.id)}
                                                    disabled={deletingId === article.id}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all disabled:opacity-50"
                                                    title="Xóa"
                                                >
                                                    {deletingId === article.id ? (
                                                        <span className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin block" />
                                                    ) : (
                                                        <Trash2 className="w-5 h-5" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
