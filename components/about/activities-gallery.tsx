'use client';

import { FadeIn } from "@/components/ui/motion/fade-in";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export function ActivitiesGallery() {
    const t = useTranslations('about');

    // Using direct reliable Unsplash IDs for Logistics/Team/Office
    const images = [
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/YEP%202025(4).jpg", // Warehouse containers
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/TEAM%20BUILDING%20T%E1%BA%A0I%20QUY%20NH%C6%A0N%202.jpg", // Shipping
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/TEAM%20BUILDING%20T%E1%BA%A0I%20QUY%20NH%C6%A0N%207.jpg", // Logistics worker
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/YEP%202025(1).jpg", // Port
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/KHAI%20TR%C6%AF%C6%A0NG%20%C4%90%E1%BA%A0I%20L%C3%9D%20%E1%BB%A6Y%20QUY%E1%BB%80N%20VIETTEL%20POST%20CHI%20NH%C3%81NH%20HCM%204.jpg", // Delivery van
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/TEAM%20BUILDING%20T%E1%BA%A0I%20QUY%20NH%C6%A0N%2016.jpg", // Office meeting
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/20.10.jpg", // Truck fleet
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/Adobe%20Express%20-%20file.jpg", // Handshake/Deal
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/KHAI%20TR%C6%AF%C6%A0NG%20%C4%90%E1%BA%A0I%20L%C3%9D%20%E1%BB%A6Y%20QUY%E1%BB%80N%20VIETTEL%20POST%20CHI%20NH%C3%81NH%20HCM%205(1).jpg",
        "https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/TEAM%20BUILDING%20T%E1%BA%A0I%20QUY%20NH%C6%A0N%2046.jpg"
    ];

    return (
        <section className="py-12 md:py-20 bg-gradient-to-b from-primary/5 via-blue-50/40 to-primary/5 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-primary/8 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-cyan-300/10 rounded-full blur-3xl" />
            </div>
            <div className="container mx-auto px-4 text-center relative z-10">
                <FadeIn>
                    <p className="text-primary font-bold tracking-widest mb-2 text-xs md:text-sm uppercase">{t('activitiesLabel')}</p>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-8 md:mb-12">{t('activitiesTitle')}</h2>
                </FadeIn>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                    {images.map((url, i) => (
                        <FadeIn key={i} delay={0.1 * i} className={`rounded-xl md:rounded-2xl overflow-hidden h-36 sm:h-56 md:h-72 shadow-md hover:shadow-xl transition-all duration-500 ${i === 0 || i === 5 ? 'col-span-2' : 'col-span-1'}`}>
                            <div className="w-full h-full relative group cursor-pointer overflow-hidden">
                                <Image
                                    src={url}
                                    alt={`${t('activitiesAlt')} ${i + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                                    <span className="text-white font-medium text-xs md:text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{t('activitiesHover')}</span>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
