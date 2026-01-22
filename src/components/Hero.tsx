'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export const Hero = () => {
    const { dict } = useLanguage();

    // Create a small grid of background dots for a subtle texture
    const backgroundDots = Array.from({ length: 40 });

    return (
        <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
            {/* Background with dynamic effect */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-white to-white opacity-80" />
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

                {/* Minimalist Animated Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            x: [0, 80, 0],
                            y: [0, 40, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-brand/5 rounded-full blur-[100px]"
                    />
                    <motion.div
                        animate={{
                            x: [0, -60, 0],
                            y: [0, 100, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-brand-light/5 rounded-full blur-[120px]"
                    />
                </div>

                {/* Randomly Lighting Dots Grid */}
                <div className="absolute inset-0 grid grid-cols-[repeat(auto-fill,minmax(60px,1fr))] grid-rows-[repeat(auto-fill,minmax(60px,1fr))] pointer-events-none opacity-[0.5] p-10">
                    {Array.from({ length: 80 }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-1 h-1 bg-slate-300 rounded-full mx-auto my-auto"
                            animate={{
                                backgroundColor: ["#cbd5e1", "#8B0000", "#cbd5e1"],
                                scale: [1, 1.5, 1],
                                opacity: [0.2, 0.8, 0.2]
                            }}
                            transition={{
                                duration: 5 + Math.random() * 5,
                                repeat: Infinity,
                                repeatDelay: Math.random() * 15,
                                delay: Math.random() * 10,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                {/* Animated accent circles */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.08, 0.03] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-1/4 -right-1/4 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-brand uppercase bg-brand/5 rounded-full border border-brand/10 backdrop-blur-sm">
                        Consultoría SAP Líder
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                        {dict.hero.title.split(' ').map((word, i) => (
                            <span key={i} className={word === "SAP" ? "text-brand" : ""}>
                                {word}{' '}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed font-light">
                        {dict.hero.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#contacto"
                            className="group px-8 py-4 bg-brand hover:bg-brand-light text-white font-semibold rounded-lg transition-all duration-300 flex items-center shadow-lg shadow-brand/20 hover:scale-105"
                        >
                            {dict.hero.cta}
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="#soluciones"
                            className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-200 transition-all duration-300 hover:scale-105"
                        >
                            Nuestras Soluciones
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-300"
            >
                <ChevronDown className="w-8 h-8" />
            </motion.div>
        </section>
    );
};
