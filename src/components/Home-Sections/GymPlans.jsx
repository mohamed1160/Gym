import React, { useEffect, useRef } from "react";

const gymPlans = [
    {
        title: "BASIC",
        subtitle: "Perfect for beginners",
        price: "$29",
        priceDetail: "/month",
        popular: false,
        features: ["Weekday Access", "Basic Equipment", "Locker Room", "Free Parking", "2 Classes/Week"],
    },
    {
        title: "PREMIUM",
        subtitle: "Best for regulars",
        price: "$59",
        priceDetail: "/month",
        popular: true,
        features: ["24/7 Access", "All Equipment", "Personal Locker", "Unlimited Classes", "1 PT Session"],
    },
    {
        title: "ELITE",
        subtitle: "Serious athletes",
        price: "$99",
        priceDetail: "/month",
        popular: false,
        features: ["VIP 24/7 Access", "Private Area", "4 PT Sessions", "Recovery Room", "Priority Booking"],
    },
];

const GymPlans = () => {
    const cardsRef = useRef([]);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -20% 0px",
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("animate-card");
                }
            });
        }, observerOptions);

        cardsRef.current.forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <div className=" flex flex-col items-center justify-between mb-20">
            {/* Header - Fixed Top */}
            <div className="text-center w-full max-w-4xl mx-auto animate-header">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl  mb-4   font-extrabold text-transparent [-webkit-text-stroke:2px_#F2FD84] uppercase tracking-tight leading-tight">
                    Choose Your Plan
                </h2>
                <div className="w-16 h-1 mx-auto mb-4 bg-gradient-to-r from-[#F2FD84] to-yellow-400 rounded-full shadow-md"></div>
                <p className="text-base sm:text-lg lg:text-xl text-gray-300 font-light max-w-lg mx-auto leading-relaxed px-2">Select the perfect membership for your fitness journey</p>
            </div>

            {/* Plans Grid - Center */}
            <div className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-10 flex-1">
                {gymPlans.map((plan, index) => (
                    <PlanCard key={index} plan={plan} ref={(el) => (cardsRef.current[index] = el)} />
                ))}
            </div>
        </div>
    );
};

const PlanCard = React.forwardRef(({ plan }, ref) => {
    return (
        <div
            ref={ref}
            className="card-container relative group h-full opacity-0 translate-y-12 scale-[0.95] transition-all duration-800 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-[#F2FD84]/5">
            <div className="relative bg-gray-900/30 hover:bg-gray-900/40 backdrop-blur-l border border-white/5 hover:border-[#F2FD84]/10 rounded-lg p-5 hover:p-6 shadow-lg hover:shadow-2xl hover:shadow-[#F2FD84]/15 transition-all duration-400 hover:-translate-y-1.5 h-full">
                {/* Compact Popular Badge */}
                {plan.popular && (
                    <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#F2FD84] to-yellow-400 text-gray-900 font-bold px-4 py-1 rounded-md text-xs uppercase tracking-wider shadow-md shadow-[#F2FD84]/30">
                        🔥 Most Popular
                    </div>
                )}

                {/* Compact Title */}
                <div className="text-center mb-4 pb-4 border-b border-white/3">
                    <h3 className="text-lg sm:text-xl font-black text-white mb-1.5 uppercase tracking-wide bg-gradient-to-r from-white to-gray-300 bg-clip-text">{plan.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-medium uppercase tracking-wider opacity-85">{plan.subtitle}</p>
                </div>

                {/* Compact Price */}
                <div className="text-center mb-5 pb-3 border-b border-white/3">
                    <div className="inline-flex items-baseline gap-1 mb-1.5">
                        <span className="text-2xl sm:text-3xl font-black text-[#F2FD84] drop-shadow-md">{plan.price}</span>
                        <span className="text-xs sm:text-sm text-gray-500 font-medium uppercase">{plan.priceDetail}</span>
                    </div>
                    <div className="w-14 h-px mx-auto bg-gradient-to-r from-[#F2FD84]/20 rounded"></div>
                </div>

                {/* Compact Features */}
                <ul className="space-y-2 mb-5">
                    {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 group/feature hover:translate-x-1 transition-all duration-200">
                            <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-br from-[#F2FD84] to-yellow-400 rounded-md shadow-sm shadow-[#F2FD84]/20 hover:scale-105 transition-all duration-200">
                                <svg className="w-3 h-3 text-gray-900 drop-shadow-xs mx-[0.15rem] mt-[0.15rem]" fill="currentColor" viewBox="0 0 16 16">
                                    <path
                                        clipRule="evenodd"
                                        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                                        fillRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <span className="text-xs font-medium text-white/90 flex-1 leading-tight">{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Compact CTA */}
                <button className="w-full py-2.5 px-3 bg-gradient-to-r from-[#F2FD84] to-yellow-400 hover:from-yellow-400 hover:to-[#F2FD84] text-gray-900 font-bold text-xs uppercase tracking-wide rounded-md shadow-md shadow-[#F2FD84]/20 hover:shadow-lg hover:shadow-[#F2FD84]/40 transition-all duration-300 hover:scale-105 border hover:border-white/10">
                    Get {plan.title}
                </button>
            </div>
        </div>
    );
});

export default GymPlans;
