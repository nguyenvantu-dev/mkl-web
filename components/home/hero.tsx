'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const HERO_SLIDES = [
    {
        titleKey: 'title',
        descKey: 'description',
        bg: 'https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/company/xe.jpg'
    },
    {
        titleKey: 'slide2Title',
        descKey: 'slide2Desc',
        bg: 'https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/ChatGPT%20Image%2010_27_00%2011%20thg%202%2C%202026.jpg'
    },
    {
        titleKey: 'slide3Title',
        descKey: 'slide3Desc',
        bg: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop'
    },
    {
        titleKey: 'slide4Title',
        descKey: 'slide4Desc',
        bg: 'https://pub-99c08cb1333848799ea7396fa0c922e1.r2.dev/mkl/updated-image/ad09b544-e851-4140-803c-3b0bbfa77356.jpg'
    },
];

export function HeroSection() {
    const t = useTranslations('hero');

    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isFirstBgLoaded, setIsFirstBgLoaded] = useState(false);
    const [isHeroFallbackReady, setIsHeroFallbackReady] = useState(false);

    // Preload all slide background images
    useEffect(() => {
        HERO_SLIDES.forEach((slide) => {
            const img = new window.Image();
            img.src = slide.bg;
        });
    }, []);

    // Auto-slide every 6 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
                setIsAnimating(false);
            }, 300);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    // Prevent users from seeing unstable first-paint layout while assets settle
    useEffect(() => {
        if (isFirstBgLoaded) return;
        const fallbackTimer = setTimeout(() => {
            setIsHeroFallbackReady(true);
        }, 1400);
        return () => clearTimeout(fallbackTimer);
    }, [isFirstBgLoaded]);

    const isHeroContentReady = isFirstBgLoaded || isHeroFallbackReady;

    const handleSlideChange = (index: number) => {
        if (index === currentSlide) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentSlide(index);
            setIsAnimating(false);
        }, 300);
    };

    return (
        <section className="hero-section" style={{
            minHeight: '85vh',
            height: '85vh',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center'
        }}>
            {/* Fallback keeps first paint stable while hero image is loading */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#0f172a',
                    zIndex: 0,
                    opacity: isFirstBgLoaded ? 0 : 1,
                    transition: 'opacity 0.35s ease'
                }}
            />

            {/* Priority image for first slide to reduce first-load flicker/shift */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: currentSlide === 0 ? 1 : 0, transition: 'opacity 1s ease-in-out' }}>
                <Image
                    src={HERO_SLIDES[0].bg}
                    alt=""
                    fill
                    priority
                    fetchPriority="high"
                    sizes="100vw"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    onLoad={() => setIsFirstBgLoaded(true)}
                />
            </div>

            {/* Background images with crossfade */}
            {HERO_SLIDES.map((slide, index) => (
                <div
                    key={index}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `url(${slide.bg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        opacity: index === 0 ? 0 : (index === currentSlide ? 1 : 0),
                        transition: 'opacity 1s ease-in-out',
                        zIndex: 0
                    }}
                />
            ))}
            {/* Decorative Animated Shapes */}
            <div className="ca-slider-2-shape p-absolute shape-2-slider">
                <Image src="/images/slider-shape-2.1.png" alt="" width={1920} height={320} />
            </div>
            <div className="ca-slider-2-shape p-absolute shape-1-slider">
                <Image src="/images/slider-shape-2.2.png" alt="" width={1920} height={320} />
            </div>
            <div className="ca-slider-2-shape p-absolute shape-3-slider">
                <Image src="/images/ca-black-shpae-2.png" alt="" width={1920} height={1080} />
            </div>

            {/* Dark Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.75) 50%, transparent 100%)',
                zIndex: 1
            }}></div>

            <div
                className="container mx-auto px-4 relative"
                style={{
                    zIndex: 10,
                    width: '100%',
                    opacity: isHeroContentReady ? 1 : 0,
                    transition: 'opacity 0.35s ease'
                }}
            >
                <div className="w-full md:w-10/12 lg:w-8/12">
                    <div
                        className="hero-content"
                        style={{
                            width: '100%',
                            textAlign: 'left'
                        }}
                    >
                            {/* Slides container */}
                            <div className="slides-wrapper" style={{ minHeight: '280px', position: 'relative' }}>
                                {HERO_SLIDES.map((slide, index) => (
                                    <div
                                        key={index}
                                        className="slide-item"
                                        style={{
                                            opacity: index === currentSlide ? 1 : 0,
                                            transform: index === currentSlide ? 'translateY(0)' : 'translateY(20px)',
                                            position: index === currentSlide ? 'relative' : 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                            pointerEvents: index === currentSlide ? 'auto' : 'none'
                                        }}
                                    >
                                        <h1 style={{
                                            fontSize: 'clamp(36px, 5vw, 56px)',
                                            lineHeight: '1.15',
                                            fontWeight: 700,
                                            color: '#fff',
                                            marginBottom: '24px',
                                            textTransform: 'capitalize',
                                            maxWidth: '760px'
                                        }}>
                                            {t(slide.titleKey)}
                                        </h1>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.85)',
                                            fontSize: '18px',
                                            lineHeight: '1.8',
                                            marginBottom: '40px',
                                            maxWidth: '600px'
                                        }}>
                                            {t(slide.descKey)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Buttons with animation */}
                            <div
                                className="hero-buttons"
                                style={{
                                    display: 'flex',
                                    gap: '16px',
                                    flexWrap: 'wrap',
                                    opacity: isAnimating ? 0 : 1,
                                    transform: isAnimating ? 'translateY(10px)' : 'translateY(0)',
                                    transition: 'all 0.4s ease'
                                }}
                            >
                                <Link
                                    href="/dich-vu/van-tai"
                                    className="hero-btn-primary"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '16px 36px',
                                        backgroundColor: '#00ADEF',
                                        color: '#fff',
                                        fontWeight: 700,
                                        fontSize: '15px',
                                        textDecoration: 'none',
                                        borderRadius: '50px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        boxShadow: '0 4px 20px rgba(0, 173, 239, 0.4)',
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    {t('viewServices')}
                                </Link>
                                <Link
                                    href="/lien-he"
                                    className="hero-btn-secondary"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '16px 36px',
                                        backgroundColor: 'rgba(30, 40, 55, 0.6)',
                                        color: 'rgba(255,255,255,0.95)',
                                        fontWeight: 600,
                                        fontSize: '15px',
                                        textDecoration: 'none',
                                        borderRadius: '50px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        border: '2px solid rgba(100, 120, 150, 0.6)',
                                        backdropFilter: 'blur(10px)',
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    {t('contactUs')}
                                </Link>
                            </div>

                            {/* Slide indicators */}
                            <div style={{ display: 'flex', gap: '10px', marginTop: '40px' }}>
                                {HERO_SLIDES.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSlideChange(index)}
                                        style={{
                                            width: index === currentSlide ? '40px' : '12px',
                                            height: '12px',
                                            borderRadius: '6px',
                                            backgroundColor: index === currentSlide ? '#00ADEF' : 'rgba(255,255,255,0.4)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.4s ease',
                                        }}
                                        aria-label={`Go to slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                    </div>
                </div>
            </div>

            {/* CSS for shapes */}
            <style jsx>{`
                .p-absolute {
                    position: absolute;
                }
                
                .shape-1-slider img {
                    width: 100%;
                    animation: float-orbit 20s linear infinite;
                }
                
                .shape-2-slider img {
                    width: 100%;
                    animation: float-orbit 25s linear infinite reverse;
                }
                
                @keyframes float-orbit {
                    0% { transform: translate(0px, 0px) rotate(0deg); }
                    25% { transform: translate(-20px, 15px) rotate(1deg); }
                    50% { transform: translate(-10px, -5px) rotate(0deg); }
                    75% { transform: translate(10px, 15px) rotate(-1deg); }
                    100% { transform: translate(0px, 0px) rotate(0deg); }
                }
                
                .shape-2-slider {
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2;
                }
                
                .shape-1-slider {
                    bottom: 0;
                    z-index: 2;
                }
                
                .shape-3-slider {
                    left: 0;
                    top: 0;
                    height: 100%;
                    width: 100%;
                    z-index: 1;
                    opacity: 0.2;
                    animation: pulse-fade 10s ease-in-out infinite;
                }

                @keyframes pulse-fade {
                    0%, 100% { opacity: 0.2; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.05); }
                }
                
                .hero-btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(0, 173, 239, 0.5);
                }
                
                .hero-btn-secondary:hover {
                    background-color: rgba(0, 173, 239, 0.2);
                    border-color: #00ADEF;
                }
                
                @media (max-width: 768px) {
                    .hero-section {
                        min-height: 100vh;
                        padding-top: 100px;
                    }

                    .shape-2-slider,
                    .shape-1-slider,
                    .shape-3-slider {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
}
