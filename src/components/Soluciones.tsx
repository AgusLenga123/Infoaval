'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from './SectionHeader';
import { Banknote, FileText, PenTool, TableProperties, ExternalLink, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const Soluciones = () => {
    const { dict } = useLanguage();

    const icons = [Banknote, FileText, PenTool, TableProperties];

    return (
        <section id="soluciones" className="py-24 bg-slate-50 dark:bg-slate-900/50">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Ecosistema SAP"
                    title={dict.soluciones.title}
                    subtitle="Implementamos soluciones tecnológicas que transforman la complejidad en agilidad operativa."
                />

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {dict.soluciones.items.map((solution, i) => {
                        const Icon = icons[i] || FileText;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 bg-white dark:bg-slate-800 rounded-3xl border border-brand-border hover:border-brand/40 hover:shadow-2xl transition-all duration-500 group flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 bg-brand/5 dark:bg-brand/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                                    <Icon className="w-8 h-8 text-brand group-hover:text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
                                    {solution.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
                                    {solution.description}
                                </p>

                                {solution.external ? (
                                    <a
                                        href={solution.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl hover:bg-brand dark:hover:bg-brand transition-colors group/btn shadow-lg"
                                    >
                                        <span>{solution.cta}</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                ) : (
                                    <Link
                                        href={solution.link}
                                        className="inline-flex items-center space-x-2 px-6 py-3 bg-brand text-white font-bold rounded-xl hover:bg-brand-light transition-colors shadow-lg shadow-brand/20 group/btn"
                                    >
                                        <span>{solution.cta}</span>
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
