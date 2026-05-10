'use client';

import { useState } from "react";
import { useTranslations } from 'next-intl';
import { Button } from "@/components/ui/button";
import { Toast } from "@/components/ui/toast";
import { submitContactForm } from "@/lib/api/contact";

export function ContactForm() {
    const t = useTranslations('contact.form');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        content: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.phone || !formData.email) {
            return;
        }

        setIsSubmitting(true);

        try {
            await submitContactForm(formData);
            setShowToast(true);
            setFormData({ name: '', phone: '', email: '', content: '' });
        } catch (error) {
            console.error('Failed to submit form:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-100 shadow-sm">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-gray-700">{t('name')}</label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            placeholder=""
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-bold text-gray-700">{t('phone')}</label>
                        <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            placeholder=""
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-bold text-gray-700">{t('email')}</label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            placeholder=""
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="content" className="text-sm font-bold text-gray-700">{t('content')}</label>
                        <textarea
                            id="content"
                            rows={4}
                            value={formData.content}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                            placeholder=""
                        ></textarea>
                    </div>

                    <div className="flex justify-center pt-2">
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-full px-12 h-12 uppercase font-bold tracking-wider border-2 border-primary bg-white text-primary hover:bg-primary/10 transition-all disabled:opacity-70"
                        >
                            {isSubmitting ? t('submitting') : t('submit')}
                        </Button>
                    </div>
                </form>
            </div>

            <Toast
                message={t('successMessage')}
                isVisible={showToast}
                onClose={() => setShowToast(false)}
            />
        </>
    );
}
