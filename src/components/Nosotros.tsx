'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle2, Award, Users, Rocket } from 'lucide-react';

export const Nosotros = () => {
    const { dict } = useLanguage();

    const stats = [
        { icon: Award, label: 'Años de Experiencia', value: '20+' },
        { icon: Users, label: 'Expertos SAP', value: '50+' },
        { icon: Rocket, label: 'Proyectos Exitosos', value: '200+' },
    ];

    return (
        <section id="nosotros" className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-brand font-bold uppercase tracking-widest text-sm mb-4 block">Sobre Nosotros</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-8 leading-tight">
                            {dict.nosotros.title}
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            {dict.nosotros.content}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            {stats.map((stat, i) => (
                                <div key={i} className="p-6 bg-brand-accent dark:bg-slate-900 rounded-xl border border-brand-border group hover:border-brand/30 transition-colors">
                                    <stat.icon className="w-8 h-8 text-brand mb-4 group-hover:scale-110 transition-transform" />
                                    <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-slate-500 dark:text-slate-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center">
                                <CheckCircle2 className="w-6 h-6 text-brand mr-3" />
                                {dict.nosotros.experience}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 pl-9">
                                {dict.nosotros.experienceContent}
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                                alt="Infoaval Team"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand/40 to-transparent" />
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-light/10 rounded-full blur-3xl" />
                        <div className="absolute top-1/2 -translate-y-1/2 -right-6 w-12 h-48 bg-brand rounded-full opacity-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
