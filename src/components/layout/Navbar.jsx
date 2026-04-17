import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const baseStyle = "transition duration-300 ease-in-out cursor-pointer";
    const activeStyle = "text-[#F2FD84] font-bold";
    const normalStyle = "text-white hover:text-gray-400";

    const pages = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Classes", path: "/classes" },
        { name: "Blog", path: "/blog" },
        { name: "Timetable", path: "/timetable" },
    ];

    // handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 text-white transition-all duration-500 ${scrolled ? "bg-black/40 backdrop-blur-xl border-b border-white/20 py-3.5" : "bg-transparent py-4"}`}>
            {/* Top Bar */}
            <div className="px-4 md:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <img src="https://fitflex-react.vercel.app/assets/img/logo.svg" alt="GYM" className={`transition-all duration-500 ${scrolled ? "w-24" : "w-32"}`} />

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8">
                    {pages.map((page) => (
                        <li key={page.path}>
                            <NavLink to={page.path} end={page.path === "/"} className={({ isActive }) => `${baseStyle} ${isActive ? activeStyle : normalStyle} ${scrolled ? "text-sm" : "text-base"}`}>
                                {page.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Contact Button */}
                <button className={`hidden md:block border border-white font-bold transition ${scrolled ? "px-4 py-1 text-sm" : "px-6 py-2 text-base"}  hover:bg-[#F2FD84] hover:text-black`}>
                    Contact
                </button>

                {/* Mobile Icon */}
                <button onClick={() => setOpen(!open)} className="md:hidden">
                    {open ? (
                        <svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                        </svg>
                    ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                            <path d="M16 5H3" />
                            <path d="M16 12H3" />
                            <path d="M16 19H3" />
                            <path d="M21 5h.01" />
                            <path d="M21 12h.01" />
                            <path d="M21 19h.01" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-6 pb-6 flex flex-col gap-4 bg-black/90 backdrop-blur-lg">
                    {pages.map((page) => (
                        <NavLink key={page.path} to={page.path} onClick={() => setOpen(false)} className={({ isActive }) => `${baseStyle} ${isActive ? activeStyle : normalStyle}`}>
                            {page.name}
                        </NavLink>
                    ))}

                    <button className="mt-2 border border-white px-6 py-2 font-bold hover:bg-[#F2FD84] hover:text-black transition">Contact</button>
                </div>
            </div>
        </nav>
    );
}
