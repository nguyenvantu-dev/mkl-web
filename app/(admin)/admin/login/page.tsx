'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Lock, User, AlertCircle } from 'lucide-react';
import Image from 'next/image';

export default function AdminLoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login, error: authError } = useAuth();
    const router = useRouter();
    const [localError, setLocalError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLocalError('');
        setIsSubmitting(true);

        try {
            const success = await login(username, password);
            if (success) {
                router.push('/admin/tin-tuc');
            } else {
                setIsSubmitting(false);
            }
        } catch {
            setIsSubmitting(false);
        }
    };

    const displayError = authError || localError;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b1f3f] via-[#00ADEF]/20 to-white p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-100">
                    <div className="text-center mb-8">
                        <div className="mx-auto mb-4 flex items-center justify-center gap-3">
                            <Image
                                src="/logo/logo.png"
                                alt="MKL"
                                width={48}
                                height={48}
                                className="h-12 w-auto object-contain"
                                priority
                            />
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-[#0b1f3f] text-xl leading-none tracking-tight">MINH KHAI</span>
                                <span className="text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase">Logistic</span>
                            </div>
                        </div>
                        <h1 className="text-2xl font-bold text-[#0b1f3f]">Admin Panel</h1>
                        <p className="text-gray-500 mt-2">Đăng nhập để quản lý tin tức</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {displayError && (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3 text-red-600">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <span className="text-sm">{displayError}</span>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tên đăng nhập
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00ADEF] focus:ring-1 focus:ring-[#00ADEF] transition-all"
                                    placeholder="Nhập tên đăng nhập"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mật khẩu
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00ADEF] focus:ring-1 focus:ring-[#00ADEF] transition-all"
                                    placeholder="Nhập mật khẩu"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-[#00ADEF] text-white font-semibold rounded-xl hover:bg-[#008bc0] focus:outline-none focus:ring-2 focus:ring-[#00ADEF] focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Đang đăng nhập...
                                </span>
                            ) : (
                                'Đăng nhập'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
