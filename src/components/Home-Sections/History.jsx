import React, { useEffect, useRef, useState } from "react";
import img1 from "../../assets/home/images/img1.jpg";
import img2 from "../../assets/home/images/img2.jpg";
import img3 from "../../assets/home/images/img3.jpg";
import img4 from "../../assets/home/images/img4.jpg";

export default function LegacySection() {
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);

    const images = [img1, img2, img3, img4];

    useEffect(() => {
        let ticking = false;

        const updateProgress = () => {
            if (!sectionRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const windowH = window.innerHeight;

            let p = 1 - rect.top / (windowH * 0.8);
            p = Math.max(0, Math.min(1, p));

            setProgress((prev) => prev + (p - prev) * 0.12);
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(updateProgress);
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section ref={sectionRef} className="relative bg-black text-white overflow-hidden">
            <div className="sticky top-0 h-screen flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 px-4 sm:px-8 lg:px-20 py-12 lg:py-0">
                {/* Image Stack - Responsive */}
                <div className="relative w-full max-w-[90vw] lg:w-[500px] lg:h-[450px] h-[60vh] max-h-[500px] will-change-transform overflow-hidden rounded-3xl bg-black/30 backdrop-blur-md mx-auto lg:mx-0">
                    {images.map((img, i) => {
                        // Responsive positions
                        const positions = [
                            // Mobile: أبسط ترتيب
                            {
                                mobile: { top: "40%", left: "50%", scale: 0.25 },
                                desktop: { top: "35%", left: "50%", scale: 0.2 },
                                delay: 0,
                            },
                            {
                                mobile: { top: "20%", left: "65%", scale: 0.22 },
                                desktop: { top: "15%", left: "70%", scale: 0.25 },
                                delay: 0.25,
                            },
                            {
                                mobile: { top: "65%", left: "30%", scale: 0.22 },
                                desktop: { top: "60%", left: "25%", scale: 0.25 },
                                delay: 0.35,
                            },
                            {
                                mobile: { top: "50%", left: "75%", scale: 0.28 },
                                desktop: { top: "45%", left: "80%", scale: 0.3 },
                                delay: 0.5,
                            },
                        ];

                        const pos = positions[i];
                        const isMobile = window.innerWidth < 1024;

                        const finalTop = isMobile ? pos.mobile.top : pos.desktop.top;
                        const finalLeft = isMobile ? pos.mobile.left : pos.desktop.left;
                        const startScale = isMobile ? pos.mobile.scale : pos.desktop.scale;

                        const showProgress = Math.max(0, (progress - pos.delay) / 0.35);

                        // Responsive image size
                        const imgWidth = isMobile ? "160px" : "200px";
                        const imgHeight = isMobile ? "220px" : "280px";

                        return (
                            <img
                                key={i}
                                src={img}
                                className="absolute object-cover rounded-2xl shadow-2xl will-change-transform cursor-pointer hover:brightness-110 transition-all duration-300"
                                style={{
                                    width: imgWidth,
                                    height: imgHeight,
                                    top: finalTop,
                                    left: finalLeft,
                                    transform: showProgress >= 1 ? "translate(-50%, -50%) scale(1) rotate(0deg)" : `translate(-50%, -50%) scale(${startScale}) rotate(${i * 12}deg)`,
                                    zIndex: i === 0 ? 10 : 5 - i,
                                    opacity: Math.min(1, showProgress * 1.3),
                                    transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                                    filter: showProgress >= 1 ? "brightness(1.15) saturate(1.2)" : "brightness(0.5) saturate(0.8)",
                                }}
                                alt={`Legacy image ${i + 1}`}
                                loading="lazy"
                            />
                        );
                    })}
                </div>

                {/* Text Content - Responsive */}
                <div className="w-full lg:w-[380px] max-w-sm text-center lg:text-left flex flex-col items-center lg:items-start">
                    <h1 className="text-4xl font-extrabold text-transparent [-webkit-text-stroke:2px_#F2FD84] sm:text-4xl lg:text-5xl xl:text-6xl  mb-6 lg:mb-8 leading-tight bg-clip-text  drop-shadow-2xl ">
                        OUR MISSION
                    </h1>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg xl:text-xl tracking-wide max-w-md mx-auto lg:mx-0">
                        Since 1965, Gold's Gym has been the symbol of strength and transformation. Where champions are made and legacies are built.
                    </p>
                </div>
            </div>
        </section>
    );
}
