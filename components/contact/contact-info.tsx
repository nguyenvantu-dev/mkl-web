'use client';

import { useState } from "react";
import { useTranslations } from 'next-intl';
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { FadeIn } from "@/components/ui/motion/fade-in";

export function ContactInfo() {
    const t = useTranslations('contact');
    const [activeBranch, setActiveBranch] = useState<'hn' | 'hcm'>('hn');

    const branches = {
        hn: {
            id: 'hn',
            name: t('headquartersHN'),
            address: "60 Trương Công Giai, Cầu Giấy, Hà Nội",
            mapQuery: "60 Trương Công Giai, Cầu Giấy, Hà Nội"
        },
        hcm: {
            id: 'hcm',
            name: t('branchHCM'),
            address: "21 Đào Duy Anh, Quận Phú Nhuận, TP.HCM",
            mapQuery: "21 Đào Duy Anh, Quận Phú Nhuận, Hồ Chí Minh"
        }
    };

    const currentBranch = branches[activeBranch];

    return (
        <div className="space-y-8 h-full flex flex-col">
            <FadeIn>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('title')}</h2>
                    <p className="text-gray-600 mb-8">
                        {t('subtitle')}
                    </p>
                </div>

                {/* Static Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                             <Phone className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm uppercase mb-1">HOTLINE</h3>
                            <p className="text-gray-700 font-medium">0979 250 080</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm uppercase mb-1">{t('email')}</h3>
                            <p className="text-gray-700">contact@mklexpress.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm uppercase mb-1">{t('workingHours')}</h3>
                            <p className="text-gray-700">{t('workingTime')}</p>
                        </div>
                    </div>
                </div>

                {/* Branch Selector & Map */}
                <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
                    {/* Tabs */}
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setActiveBranch('hn')}
                            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${activeBranch === 'hn' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                        >
                            {t('hanoiBranch')}
                        </button>
                        <button
                            onClick={() => setActiveBranch('hcm')}
                            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${activeBranch === 'hcm' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                        >
                            {t('hcmBranch')}
                        </button>
                    </div>

                    {/* Branch Details */}
                    <div className="p-6">
                        <div className="flex items-start gap-3 mb-6">
                            <MapPin className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-bold text-gray-900">{currentBranch.name}</h3>
                                <p className="text-gray-600">{currentBranch.address}</p>
                            </div>
                        </div>

                        {/* Map Iframe */}
                        <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight={0}
                                marginWidth={0}
                                src={`https://maps.google.com/maps?q=${encodeURIComponent(currentBranch.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                className=""
                            ></iframe>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}
