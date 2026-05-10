'use client';

import { FadeIn } from "@/components/ui/motion/fade-in";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export function ContractGallery() {
    const t = useTranslations('servicesPage');

    const images = [
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/K%C3%9D%20K%E1%BA%BET%20H%E1%BB%A2P%20%C4%90%E1%BB%92NG%20V%E1%BA%ACN%20T%E1%BA%A2I_L%E1%BA%A0NG%20S%C6%A0N%202.jpg", title: "Ký kết hợp đồng vận tải Lạng Sơn" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/K%C3%9D%20K%E1%BA%BET%20H%E1%BB%A2P%20%C4%90%E1%BB%92NG%20V%E1%BA%ACN%20T%E1%BA%A2I_L%E1%BA%A0NG%20S%C6%A0N%201.jpg", title: "Đối tác chiến lược khu vực phía Bắc" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/MINH%20KH%E1%BA%A2I%20LOGISTIC%20%26%20C%C3%94NG%20VI%C3%8AN%20LOGISTICS%20VIETTEL%20L%E1%BA%A0NG%20S%C6%A0N%20B%C3%80N%20GIAO%20%C4%90%E1%BB%98I%20XE%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C%202.jpg", title: "Bàn giao xe với Viettel Logistics" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/K%C3%9D%20K%E1%BA%BET%20H%E1%BB%A2P%20%C4%90%E1%BB%92NG%20V%E1%BA%ACN%20T%E1%BA%A2I_L%E1%BA%A0NG%20S%C6%A0N%203.jpg", title: "Hợp tác dài hạn với đối tác" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/MINH%20KH%E1%BA%A2I%20LOGISTIC%20%26%20C%C3%94NG%20VI%C3%8AN%20LOGISTICS%20VIETTEL%20L%E1%BA%A0NG%20S%C6%A0N%20B%C3%80N%20GIAO%20%C4%90%E1%BB%98I%20XE%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C.jpg", title: "Lễ bàn giao phương tiện" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/H%E1%BB%A2P%20T%C3%81C%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C%20MINH%20KH%E1%BA%A2I%20LOGISTIC%20x%20ALETECH%202.jpg", title: "Hợp tác chiến lược với Aletech" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/H%E1%BB%A2P%20T%C3%81C%20CHI%E1%BA%BEN%20L%C6%AF%E1%BB%A2C%20MINH%20KH%E1%BA%A2I%20LOGISTIC%20x%20ALETECH.jpg", title: "Partnership Aletech" },
        { url: "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/partner/Minh%20Kh%E1%BA%A3i%20Logistic.jpg", title: "Đội ngũ Minh Khải Logistic" },
    ];

    return (
        <section className="py-20 bg-primary/5">
            <div className="container mx-auto px-4">
                {/* Header */}
                <FadeIn>
                    <div className="text-center mb-12">
                        <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 block">{t('galleryLabel')}</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            {t('galleryTitle')}
                        </h2>
                        <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            {t('galleryDesc')}
                        </p>
                    </div>
                </FadeIn>

                {/* Simple Grid Gallery */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((img, i) => (
                        <FadeIn key={i} delay={0.05 * i}>
                            <div className="relative aspect-[16/10] rounded-xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src={img.url}
                                    alt={img.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                />
                                {/* Hover overlay with title */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <div className="p-4 w-full">
                                        <p className="text-white font-medium text-sm leading-snug">
                                            {img.title}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
