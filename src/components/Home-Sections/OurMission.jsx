import React, { useEffect, useState, useRef } from "react";

// ===== LOGIC (اللوجيك كله فوق) =====
const useAnimatedCounter = (target, duration = 2000) => {
    const [count, setCount] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const animationRef = useRef();

    useEffect(() => {
        let startTime = null;

        const cubicEaseInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const eased = cubicEaseInOut(progress);
            setCount(Math.floor(eased * target));
            setIsAnimating(true);
            if (progress < 1) animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current);
    }, [target, duration]);

    return { count, isAnimating };
};

const countersData = [
    { id: 1, target: 500, label: "trainer" },
    { id: 2, target: 1250, label: "member" },
    { id: 3, target: 89, label: "country" },
];

// ===== DESIGN (الديزاين كله تحت) =====
const Counter = ({ target, label }) => {
    const { count, isAnimating } = useAnimatedCounter(target);

    return (
        <div className="flex flex-col items-center p-4 bg-black/30 backdrop-blur-lg rounded-2xl border border-[#F2FD84]/20 shadow-lg hover:shadow-[#F2FD84]/30 transition-all duration-500 group hover:scale-105">
            <div className="flex items-baseline gap-1 mb-3">
                <span
                    className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#F2FD84] to-[#E8F55D] bg-clip-text text-transparent drop-shadow-lg transition-all duration-300 ease-out ${isAnimating ? "scale-110 drop-shadow-[0_0_15px_#F2FD84]" : ""}`}>
                    {count.toLocaleString()}
                </span>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F2FD84] drop-shadow-md">+</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-300 tracking-wide text-center px-1 leading-tight">{label}</p>
        </div>
    );
};

const AnimatedCounters = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-3 p-4">
            <h1 className="text-4xl font-extrabold text-transparent [-webkit-text-stroke:2px_#F2FD84]">OUR MISSION</h1>
            <div className="relative z-10 w-full max-w-4xl px-10 py-10 bg-white/5 backdrop-blur-xl rounded-3xl border-2 border-white/30 shadow-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                    {countersData.map(({ id, target, label }) => (
                        <Counter key={id} target={target} label={label} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AnimatedCounters;
