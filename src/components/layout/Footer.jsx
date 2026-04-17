import React from "react";
import Social from "../ui/Social";

export default function Footer() {
    const footerTitles = [
        { title: "About", links: ["Our Story", "Mission & Vision", "Meet the Team", "Careers", "FAQs"] },
        { title: "Contact", links: ["Contact Us", "Locations", "Support Center", "Partnerships"] },
        { title: "Classes", links: ["Class Schedule", "Types of Workouts", "Trainers", "Virtual Classes"] },
        { title: "Resources", links: ["Blog", "Exercise Tips", "Nutrition Guides", "Equipment Reviews"] },
    ];

    return (
        <footer className= "bg-white/10 backdrop-blur-lg border-t border-white/20 text-white w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
            <div className="max-w-4xl mx-auto">
                {/* DESKTOP - EXACT SAME AS ORIGINAL */}
                <div className="hidden lg:flex justify-between gap-4">
                    {footerTitles.map((item) => (
                        <div key={item.title} className="flex flex-col items-start gap-2 flex-1 min-w-[160px]">
                            <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                            {item.links.map((link) => (
                                <a key={link} href="#" className="text-sm text-gray-400 hover:text-[#F2FD84] transition-all duration-300">
                                    {link}
                                </a>
                            ))}
                        </div>
                    ))}
                    <div className="flex flex-col items-start gap-2 flex-1 min-w-[280px]">
                        <h3 className="text-lg font-bold mb-3">Sign up for our newsletter</h3>
                        <div className="flex items-center gap-2 w-full">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F2FD84] focus:border-transparent transition-all duration-300 text-sm"
                            />
                            <button className="bg-[#F2FD84] text-black px-6 py-3 rounded-lg hover:bg-[#E8F55F] font-semibold text-sm transition-all duration-300 whitespace-nowrap shadow-md hover:shadow-lg">
                                Subscribe
                            </button>
                        </div>
                        <Social />
                    </div>
                </div>

                {/* MOBILE & TABLET - Newsletter ONLY */}
                <div className="lg:hidden flex flex-col items-center gap-6 pt-8 pb-12">
                    <div className="w-full max-w-md">
                        <h3 className="text-xl font-bold mb-6 text-center uppercase tracking-wide">Sign up for our newsletter</h3>
                        <div className="flex flex-col sm:flex-row gap-3 w-full">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-[#F2FD84]/50 focus:border-transparent transition-all duration-300 text-base shadow-lg"
                            />
                            <button className="bg-[#F2FD84] text-black px-8 py-4 rounded-xl hover:bg-[#E8F55F] font-bold text-sm uppercase tracking-wide shadow-xl hover:shadow-2xl hover:shadow-[#F2FD84]/50 transition-all duration-300 whitespace-nowrap min-w-[140px]">
                                Subscribe
                            </button>
                        </div>
                        <div className="flex justify-center pt-8">
                            <Social />
                        </div>
                    </div>
                </div>

                {/* Copyright - All Devices */}
                <div className="border-t border-white/10 pt-8 text-center">
                    <p className="text-xs text-gray-500 tracking-wide">© 2024 Gold's Gym. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
