'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b1f3f] via-[#00ADEF]/20 to-white px-4">
            <div className="text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-[150px] md:text-[200px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00ADEF] to-[#0b1f3f] leading-none">
                        404
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-[#0b1f3f] mb-4">
                        Trang không tồn tại
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                        Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00ADEF] text-white font-semibold rounded-xl hover:bg-[#008bc0] transition-all shadow-lg shadow-blue-200"
                        >
                            <Home className="w-5 h-5" />
                            Về trang chủ
                        </Link>
                        <button
                            onClick={() => window.history.back()}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0b1f3f] font-semibold rounded-xl hover:bg-gray-50 transition-all border border-gray-200 shadow-sm"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Quay lại
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
