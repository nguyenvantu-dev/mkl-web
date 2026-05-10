'use client';

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Truck, Package, Globe, ArrowRight, Plane } from "lucide-react";
import { useTranslations } from 'next-intl';

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

export function ServicesSection() {
    const t = useTranslations('services');
    const services = [
        {
            title: t('logistics.title'),
            description: t('logistics.description'),
            href: "/dich-vu/van-tai",
            isExternal: false,
            icon: Truck,
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/ContainerVaCang.jpg",
            showDesc: false
        },
        {
            title: t('express.title'),
            description: t('express.description'),
            href: "https://ghtm.com.vn/",
            isExternal: true,
            icon: Package,
            image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800&auto=format&fit=crop",
            showDesc: true
        },
        {
            title: t('international.title'),
            description: t('international.description'),
            href: "https://phuclongexpress.com/",
            isExternal: true,
            icon: Plane,
            image: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/international.png",
            showDesc: true
        },
        {
            title: t('ecommerce.title'),
            description: t('ecommerce.description'),
            href: "https://tongkhotetra.com/",
            isExternal: true,
            icon: Globe,
            image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=800&auto=format&fit=crop",
            showDesc: false
        }
    ];

    return (
        <motion.section
            className="py-12 md:py-16 bg-gray-50 relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Subtle pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230b1f3f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                {/* Decorative blobs */}
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div className="text-center mb-12 md:mb-16" variants={headerVariants}>
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Truck className="w-5 h-5 text-[#ff5a2a]" />
                        <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#ff5a2a]">
                            {t('label')}
                        </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-[#0b1b33]">
                        {t('title')}
                    </h2>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {services.map((service, index) => (
                        <motion.div key={index} variants={cardVariants}>
                            <ServiceCard service={service} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

interface ServiceCardProps {
    service: {
        title: string;
        description: string;
        href: string;
        isExternal: boolean;
        icon: React.ComponentType<{ className?: string }>;
        image: string;
        showDesc: boolean;
    };
}

function ServiceCard({ service }: ServiceCardProps) {
    const IconComponent = service.icon;

    const CardContent = (
        <motion.div
            className="group relative h-[380px] md:h-[420px] cursor-pointer"
            whileHover="hover"
            initial="initial"
        >
            {/* Image Container with overflow-hidden */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-md">
                <motion.div
                    className="w-full h-full"
                    variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.06 }
                    }}
                    transition={{ duration: 0.5 }}
                >
                    <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 25vw"
                    />
                </motion.div>
            </div>

            {/* Panel Container - outside overflow-hidden so icon is visible */}
            <div className="absolute bottom-4 left-4 right-4">
                {/* Icon Badge - positioned above panel */}
                <motion.div
                    className="absolute -top-5 left-4 w-11 h-11 bg-gradient-to-br from-[#ff5a2a] to-[#ff8c42] rounded-xl flex items-center justify-center shadow-lg z-20"
                    variants={{
                        initial: { scale: 1, y: 0 },
                        hover: { scale: 1.05, y: -12 }
                    }}
                    transition={{ duration: 0.35 }}
                >
                    <IconComponent className="w-5 h-5 text-white" />
                </motion.div>

                {/* White Panel - expands on hover to show description */}
                <motion.div
                    className="bg-white rounded-2xl pt-8 px-5 shadow-md relative z-10 overflow-hidden"
                    variants={{
                        initial: { y: 0, paddingBottom: 16 },
                        hover: { y: -16, paddingBottom: 20 }
                    }}
                    transition={{ duration: 0.35 }}
                >
                    {/* Title + Arrow Row */}
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm md:text-base font-bold text-[#0b1b33] pr-2 line-clamp-1">
                            {service.title}
                        </h3>
                        <motion.div
                            className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-[#ff5a2a] flex-shrink-0"
                            variants={{
                                initial: { x: 0 },
                                hover: { x: 4 }
                            }}
                            transition={{ duration: 0.25 }}
                        >
                            <ArrowRight className="w-4 h-4" />
                        </motion.div>
                    </div>

                    {/* Description - hidden by default, reveals on hover */}
                    <motion.div
                        className="overflow-hidden"
                        variants={{
                            initial: { height: 0, opacity: 0, marginTop: 0 },
                            hover: { height: "auto", opacity: 1, marginTop: 12 }
                        }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                        <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                            {service.description}
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );

    if (service.isExternal) {
        return (
            <a href={service.href} target="_blank" rel="noopener noreferrer">
                {CardContent}
            </a>
        );
    }

    return (
        <Link href={service.href}>
            {CardContent}
        </Link>
    );
}
