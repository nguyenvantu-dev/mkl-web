'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Phone, Mail, Facebook } from "lucide-react";
import { ZaloIcon } from "@/components/ui/zalo-icon";
import Image from "next/image";

export function Footer() {
    const t = useTranslations('footer');
    const tCommon = useTranslations('common');
    const locale = useLocale();

    return (
        <footer className="bg-gray-50 text-gray-700 relative">
            {/* Animated Trucks Road - sits above footer */}
            <div className="relative h-14 overflow-hidden bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 -mt-14 z-20">
                {/* Road surface */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-300" />
                {/* Road dashed center line */}
                <div className="absolute bottom-[6px] left-0 right-0 h-0 border-t-2 border-dashed border-gray-300/60" />

                {/* Truck 1 - Left to Right (navy container truck) */}
                <div className="absolute bottom-[3px]" style={{ animation: 'truckLTR 14s linear infinite' }}>
                    <svg width="56" height="30" viewBox="0 0 56 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Container body */}
                        <rect x="0" y="4" width="30" height="18" rx="2" fill="#0b1f3f" />
                        {/* Cabin */}
                        <rect x="30" y="8" width="16" height="14" rx="2" fill="#1a3a6c" />
                        {/* Window */}
                        <rect x="33" y="10" width="10" height="7" rx="1" fill="#87CEEB" opacity="0.7" />
                        {/* Front bumper */}
                        <rect x="46" y="14" width="4" height="4" rx="1" fill="#1a3a6c" />
                        {/* Headlight */}
                        <rect x="50" y="15" width="2" height="2" rx="0.5" fill="#FFD700" />
                        {/* Rear wheel */}
                        <circle cx="10" cy="24" r="5" fill="#444" />
                        <circle cx="10" cy="24" r="2.5" fill="#888" />
                        {/* Front wheel */}
                        <circle cx="38" cy="24" r="5" fill="#444" />
                        <circle cx="38" cy="24" r="2.5" fill="#888" />
                    </svg>
                </div>

                {/* Truck 2 - Right to Left (smaller delivery truck) */}
                <div className="absolute bottom-[3px]" style={{ animation: 'truckRTL 18s linear infinite' }}>
                    <svg width="48" height="28" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}>
                        {/* Box body */}
                        <rect x="0" y="3" width="26" height="17" rx="2" fill="#d4740f" />
                        {/* MKL text on body */}
                        <text x="13" y="14" textAnchor="middle" fontSize="6" fontWeight="bold" fill="white" style={{ transform: 'scaleX(-1)', transformOrigin: '13px 14px' }}>MKL</text>
                        {/* Cabin */}
                        <rect x="26" y="7" width="14" height="13" rx="2" fill="#b8620d" />
                        {/* Window */}
                        <rect x="28" y="9" width="9" height="6" rx="1" fill="#87CEEB" opacity="0.6" />
                        {/* Bumper */}
                        <rect x="40" y="12" width="3" height="3" rx="0.5" fill="#b8620d" />
                        {/* Headlight */}
                        <rect x="43" y="13" width="2" height="2" rx="0.5" fill="#FFD700" />
                        {/* Rear wheel */}
                        <circle cx="8" cy="22" r="4.5" fill="#444" />
                        <circle cx="8" cy="22" r="2" fill="#888" />
                        {/* Front wheel */}
                        <circle cx="34" cy="22" r="4.5" fill="#444" />
                        <circle cx="34" cy="22" r="2" fill="#888" />
                    </svg>
                </div>
            </div>

            <style>{`
                @keyframes truckLTR {
                    0% { left: -70px; }
                    100% { left: 100%; }
                }
                @keyframes truckRTL {
                    0% { right: -60px; }
                    100% { right: 100%; }
                }
            `}</style>

            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pt-16 pb-8">
                {/* Column 1: Company Info */}
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-3">
                        <Image
                            src="/logo/logo.png"
                            alt="MKL"
                            width={40}
                            height={40}
                            className="h-10 w-auto object-contain"
                        />
                        <div className="flex flex-col">
                            <span className="font-bold text-gray-900 text-base leading-none tracking-tight">{tCommon("brandName")}</span>
                            <span className="text-[10px] text-gray-500 font-bold tracking-[0.1em] uppercase">{tCommon("brandBusiness")}</span>
                        </div>
                    </Link>
                    <h3 className="font-bold text-lg text-primary uppercase">{'MK LOGISTIC CO.,LTD'}</h3>
                    <div className="flex flex-col gap-2 text-sm">
                        <p className="font-bold">{t("headquarters")}</p>
                        <p>60 Trương Công Giai, Cầu Giấy, Hà Nội</p>
                        <p className="font-bold mt-2">{t("hcmOffice")}</p>
                        <p>21 Đào Duy Anh, Phú Nhuận, TP.HCM</p>
                        <div className="flex items-center gap-2 mt-2">
                            <Phone className="h-4 w-4 text-primary" />
                            <a href="tel:0979250080" className="hover:text-primary">0979 250 080</a>
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <a href="mailto:contact@mklexpress.com" className="hover:text-primary">contact@mklexpress.com</a>
                        </div>
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="space-y-4">
                    <h3 className="font-bold text-lg text-primary uppercase">{t("quickLinks")}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/" className="hover:text-primary">{tCommon("home")}</Link></li>
                        <li><Link href="/gioi-thieu" className="hover:text-primary">{tCommon("about")}</Link></li>
                        <li><Link href="/tin-tuc" className="hover:text-primary">{tCommon("news")}</Link></li>
                        <li><Link href="/lien-he" className="hover:text-primary">{tCommon("contact")}</Link></li>
                    </ul>
                </div>

                {/* Column 3: Services */}
                <div className="space-y-4">
                    <h3 className="font-bold text-lg text-primary uppercase">{t("services")}</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link href="/dich-vu/van-tai" className="hover:text-primary flex items-center gap-1 group">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-primary transition-colors"></span>
                                {t("logistics")}
                            </Link>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary flex items-center gap-1 group">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-primary transition-colors"></span>
                                {t("expressDelivery")}
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary flex items-center gap-1 group">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-primary transition-colors"></span>
                                {t("commerce")}
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Column 4: Social/Other */}
                <div className="space-y-4">
                    <h3 className="font-bold text-lg text-primary uppercase">{t("connect")}</h3>
                    <div className="flex gap-3">
                        <a href="https://www.facebook.com/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                            <Facebook className="h-5 w-5" />
                        </a>
                        <a href="https://zalo.me/0979250080" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                            <ZaloIcon className="h-5 w-5" />
                        </a>
                    </div>
                    <div className="text-sm text-gray-500 mt-4">
                        <p>{t("workingHours")}</p>
                        <p>{t("weekdays")}</p>
                        <p>{t("saturday")}</p>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-gray-400">
                <p>{t("copyright")}</p>
            </div>
        </footer>
    );
}
