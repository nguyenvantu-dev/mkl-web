'use client';

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook, Menu, X, ChevronRight, Globe } from "lucide-react";
import { ZaloIcon } from "@/components/ui/zalo-icon";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const locale = useLocale();
    const t = useTranslations('header');
    const tCommon = useTranslations('common');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const switchLocale = (newLocale: 'vi' | 'en') => {
        router.replace(pathname, { locale: newLocale });
    };

    const navLinks = [
        { name: t("home"), href: "/" },
        { name: t("about"), href: "/gioi-thieu" },
        {
            name: t("services"),
            href: "/dich-vu/van-tai",
            children: [
                { name: t("logistics"), href: "/dich-vu/van-tai" },
                { name: t("express"), href: "https://ghtm.com.vn/" },
                { name: t("international"), href: "https://phuclongexpress.com/" },
                { name: t("ecommerce"), href: "https://tongkhotetra.com/" },
            ]
        },
        {
            name: t("news"),
            href: "/tin-tuc",
            children: [
                { name: t("newsMkl"), href: "/tin-tuc/mkl" },
                { name: t("newsIndustry"), href: "/tin-tuc/nganh" },
            ]
        },
        { name: t("contact"), href: "/lien-he" },
    ];

    return (
        <>
            {/* Top Bar - Darker & Premium */}
            <div className="bg-[#0b1f3f] text-white text-xs py-2 transition-all z-50 relative hidden md:block">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 opacity-90">
                        <a href="tel:0979250080" className="flex items-center gap-1.5 hover:text-[#00ADEF] transition-colors">
                            <Phone className="h-3.5 w-3.5" /> <span className="font-semibold">0979 250 080</span>
                        </a>
                        <a href="mailto:contact@mklexpress.com" className="hidden sm:flex items-center gap-1.5 hover:text-[#00ADEF] transition-colors">
                            <Mail className="h-3.5 w-3.5" /> contact@mklexpress.com
                        </a>
                        <span className="hidden lg:flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> Hà Nội & TP.HCM
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="opacity-70 hidden md:inline">{tCommon("connectWithUs")}</span>
                        <div className="flex gap-3">
                            <a href="https://www.facebook.com/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ADEF] transition-colors"><Facebook className="h-4 w-4" /></a>
                            <a href="https://zalo.me/0979250080" target="_blank" rel="noopener noreferrer" className="hover:text-[#00ADEF] transition-colors"><ZaloIcon className="h-4 w-4" /></a>
                        </div>
                        {/* Language Switcher */}
                        <div className="flex items-center gap-1 border-l border-white/20 pl-3">
                            <Globe className="h-3.5 w-3.5" />
                            <button
                                onClick={() => switchLocale('vi')}
                                className={cn("px-1.5 py-0.5 rounded text-xs font-medium transition-colors", locale === 'vi' ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white')}
                            >
                                VI
                            </button>
                            <span className="text-white/40">|</span>
                            <button
                                onClick={() => switchLocale('en')}
                                className={cn("px-1.5 py-0.5 rounded text-xs font-medium transition-colors", locale === 'en' ? 'bg-white/20 text-white' : 'text-white/70 hover:text-white')}
                            >
                                EN
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation - Sticky & Adaptive */}
            <header
                className={cn(
                    "sticky top-0 z-40 w-full transition-all duration-300 border-b border-transparent",
                    isScrolled
                        ? "bg-[#00ADEF]/95 backdrop-blur-md shadow-md py-2 border-[#009bd6]"
                        : "bg-[#00ADEF] py-3 md:py-4 border-[#009bd6]"
                )}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 md:gap-3 group relative z-50">
                        <div className="bg-white p-1 rounded-lg">
                            <Image
                                src="/logo/logo.png"
                                alt="MKL"
                                width={48}
                                height={48}
                                className="h-9 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                                priority
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-white text-base md:text-xl leading-none tracking-tight">{tCommon("brandName")}</span>
                            <span className="text-[9px] md:text-[10px] text-blue-100 font-bold tracking-[0.2em] uppercase">{tCommon("brandBusiness")}</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href || (link.children && link.children.some(c => pathname === c.href));

                            if (link.children) {
                                return (
                                    <div key={link.name} className="relative group">
                                        <Link
                                            href={link.href}
                                            className={cn(
                                                "text-sm font-bold tracking-wide transition-colors relative py-2 flex items-center gap-1",
                                                isActive ? "text-white" : "text-blue-50 hover:text-white"
                                            )}
                                        >
                                            {link.name}
                                            <span className={cn(
                                                "absolute bottom-0 left-0 w-full h-0.5 bg-white transform transition-transform duration-300 origin-left",
                                                isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                            )}></span>
                                        </Link>

                                        <div className="absolute top-full left-0 pt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50">
                                            <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2 relative">
                                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ADEF] to-blue-600"></div>
                                                {link.children.map((child, idx) => {
                                                    const isExternal = child.href.startsWith('http');
                                                    if (isExternal) {
                                                        return (
                                                            <a
                                                                key={idx}
                                                                href={child.href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="block px-5 py-3 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-[#00ADEF] transition-colors border-b border-gray-50 last:border-0"
                                                            >
                                                                {child.name}
                                                            </a>
                                                        );
                                                    }
                                                    return (
                                                        <Link
                                                            key={idx}
                                                            href={child.href}
                                                            className="block px-5 py-3 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-[#00ADEF] transition-colors border-b border-gray-50 last:border-0"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-bold tracking-wide transition-colors relative py-2",
                                        isActive ? "text-white" : "text-blue-50 hover:text-white"
                                    )}
                                >
                                    {link.name}
                                    <span className={cn(
                                        "absolute bottom-0 left-0 w-full h-0.5 bg-white transform transition-transform duration-300 origin-left",
                                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                    )}></span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Action Button & Mobile Menu Toggle */}
                    <div className="flex items-center gap-4">
                        <Button asChild className="hidden md:flex rounded-full bg-white hover:bg-blue-50 text-[#00ADEF] font-bold px-6 shadow-lg" size="sm">
                            <a href="https://m.me/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer">
                                {tCommon("getQuote")}
                            </a>
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className={cn(
                                "lg:hidden relative z-50 hover:bg-[#009bd6]",
                                isMobileMenuOpen ? "text-gray-900 hover:bg-gray-100" : "text-white"
                            )}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        />

                        {/* Menu Drawer */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: "0%" }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-40 lg:hidden shadow-2xl flex flex-col overflow-hidden"
                        >
                            <div className="p-5 pt-20 space-y-6 flex-grow overflow-y-auto">
                                {/* Language Switcher Mobile */}
                                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                                    <Globe className="h-4 w-4 text-gray-500" />
                                    <button
                                        onClick={() => switchLocale('vi')}
                                        className={cn("px-2 py-1 rounded text-sm font-medium transition-colors", locale === 'vi' ? 'bg-[#00ADEF] text-white' : 'text-gray-600 hover:bg-gray-200')}
                                    >
                                        Tiếng Việt
                                    </button>
                                    <button
                                        onClick={() => switchLocale('en')}
                                        className={cn("px-2 py-1 rounded text-sm font-medium transition-colors", locale === 'en' ? 'bg-[#00ADEF] text-white' : 'text-gray-600 hover:bg-gray-200')}
                                    >
                                        English
                                    </button>
                                </div>

                                <div className="space-y-1">
                                    {navLinks.map((link) => {
                                        const isActive = pathname === link.href || (link.children && link.children.some(c => pathname === c.href));

                                        if (link.children) {
                                            return (
                                                <div key={link.name} className="space-y-1">
                                                    <Link
                                                        href={link.href}
                                                        className={cn(
                                                            "block py-3 px-4 rounded-lg font-bold text-base transition-colors flex items-center justify-between group",
                                                            isActive
                                                                ? "bg-blue-50 text-[#00ADEF]"
                                                                : "text-gray-800 hover:bg-gray-50"
                                                        )}
                                                    >
                                                        {link.name}
                                                        <ChevronRight className={cn("w-4 h-4 transition-transform rotate-90", isActive ? "text-[#00ADEF]" : "text-gray-300 group-hover:text-gray-500")} />
                                                    </Link>
                                                    <div className="pl-6 space-y-1">
                                                        {link.children.map((child, idx) => {
                                                            const isChildActive = pathname === child.href;
                                                            const isExternal = child.href.startsWith('http');
                                                            if (isExternal) {
                                                                return (
                                                                    <a
                                                                        key={idx}
                                                                        href={child.href}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="block py-2 px-4 rounded-lg font-medium text-sm text-gray-600 hover:text-[#00ADEF] hover:bg-gray-50 transition-colors"
                                                                    >
                                                                        {child.name}
                                                                    </a>
                                                                );
                                                            }
                                                            return (
                                                                <Link
                                                                    key={idx}
                                                                    href={child.href}
                                                                    className={cn(
                                                                        "block py-2 px-4 rounded-lg font-medium text-sm transition-colors",
                                                                        isChildActive
                                                                            ? "text-[#00ADEF] bg-blue-50/50"
                                                                            : "text-gray-600 hover:text-[#00ADEF] hover:bg-gray-50"
                                                                    )}
                                                                >
                                                                    {child.name}
                                                                </Link>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            )
                                        }

                                        return (
                                            <Link
                                                key={link.name}
                                                href={link.href}
                                                className={cn(
                                                    "block py-3 px-4 rounded-lg font-bold text-base transition-colors flex items-center justify-between group",
                                                    isActive
                                                        ? "bg-blue-50 text-[#00ADEF]"
                                                        : "text-gray-800 hover:bg-gray-50"
                                                )}
                                            >
                                                {link.name}
                                                <ChevronRight className={cn("w-4 h-4 transition-transform", isActive ? "text-[#00ADEF]" : "text-gray-300 group-hover:text-gray-500")} />
                                            </Link>
                                        );
                                    })}
                                </div>

                                <div className="pt-6 border-t border-gray-100 space-y-4">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4">{tCommon("contactInfo")}</h4>
                                    <a href="tel:0979250080" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-[#00ADEF]">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#00ADEF]"><Phone className="w-4 h-4" /></div>
                                        <span className="font-medium text-sm">0979 250 080</span>
                                    </a>
                                    <a href="mailto:contact@mklexpress.com" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:text-[#00ADEF]">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#00ADEF]"><Mail className="w-4 h-4" /></div>
                                        <span className="font-medium text-sm">contact@mklexpress.com</span>
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 border-t border-gray-100 bg-gray-50">
                                <Button asChild className="w-full rounded-full bg-[#00ADEF] hover:bg-[#008bc0] text-white font-bold h-12 shadow-lg shadow-blue-200">
                                    <a href="https://m.me/minhkhailogistic.vn" target="_blank" rel="noopener noreferrer">
                                        {tCommon("getQuote")}
                                    </a>
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
