'use client';

import { useContactRequests } from '@/hooks/use-contact-requests';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import {
    LogOut,
    Mail,
    Phone,
    User,
    Calendar,
    CheckCircle,
    Clock,
    MessageSquare
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AdminContactRequestsPage() {
    const { contacts, isLoading, updateStatus } = useContactRequests();
    const { logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/admin/login');
    };

    const handleMarkContacted = async (id: number) => {
        await updateStatus(id, 1);
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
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
                                className="text-gray-600 hover:text-[#0b1f3f] text-sm font-medium"
                            >
                                Tin tức
                            </Link>
                            <Link
                                href="/admin/lien-he"
                                className="text-[#00ADEF] text-sm font-medium"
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
                {/* Title */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#0b1f3f]">Yêu cầu liên hệ</h2>
                    <p className="text-gray-500 mt-1">
                        {contacts.length} yêu cầu
                    </p>
                </div>

                {/* Contact List */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-8 h-8 border-4 border-[#00ADEF] border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : contacts.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
                        <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">
                            Chưa có yêu cầu liên hệ nào
                        </h3>
                        <p className="text-gray-400">
                            Các yêu cầu từ khách hàng sẽ hiển thị ở đây
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 hover:border-[#00ADEF]/30 hover:shadow-md transition-all"
                            >
                                <div className="flex flex-col sm:flex-row justify-between gap-4">
                                    {/* Contact Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-3">
                                            {contact.contactStatus === 0 ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-50 text-yellow-600 text-xs rounded-full border border-yellow-200">
                                                    <Clock className="w-3 h-3" />
                                                    Chờ liên hệ
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full border border-green-200">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Đã liên hệ
                                                </span>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <User className="w-4 h-4 text-gray-400" />
                                                <span className="font-semibold">{contact.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Phone className="w-4 h-4 text-gray-400" />
                                                <a href={`tel:${contact.phone}`} className="hover:text-[#00ADEF]">
                                                    {contact.phone}
                                                </a>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Mail className="w-4 h-4 text-gray-400" />
                                                <a href={`mailto:${contact.email}`} className="hover:text-[#00ADEF]">
                                                    {contact.email}
                                                </a>
                                            </div>
                                        </div>

                                        {contact.content && (
                                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                <p className="text-gray-600 text-sm whitespace-pre-wrap">
                                                    {contact.content}
                                                </p>
                                            </div>
                                        )}

                                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-4">
                                            <Calendar className="w-3 h-3" />
                                            {formatDate(contact.createdAt)}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    {contact.contactStatus === 0 && (
                                        <div className="flex sm:flex-col items-center gap-2">
                                            <button
                                                onClick={() => handleMarkContacted(contact.id)}
                                                className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-all cursor-pointer"
                                            >
                                                Đã liên hệ
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
