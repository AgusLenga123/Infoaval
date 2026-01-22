'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { Calendar, ArrowUpRight } from 'lucide-react';

export const Prensa = () => {
    const news = [
        {
            title: 'Infoaval participa en el SAP Sapphire 2024',
            date: '15 Jun, 2024',
            category: 'Eventos',
            image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
        },
        {
            title: 'Tendencias: La IA generativa en el núcleo de SAP S/4HANA',
            date: '22 May, 2024',
            category: 'Innovación',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
        },
        {
            title: 'Nuevo centro de excelencia SAP en Buenos Aires',
            date: '10 Abr, 2024',
            category: 'Institucional',
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        },
    ];

    return (
        <section id="prensa" className="py-24 bg-white dark:bg-slate-950">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Sala de Prensa"
                    title="Noticias e Institucional"
                    subtitle="Manténgase al tanto de nuestras últimas novedades, eventos y aportes al ecosistema tecnológico."
                />

                <div className="grid md:grid-cols-3 gap-8">
                    {news.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative h-64 mb-6 rounded-2xl overflow-hidden shadow-lg">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-brand text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
                                        {item.category}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm mb-3">
                                <Calendar className="w-4 h-4 mr-2" />
                                {item.date}
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-brand transition-colors">
                                {item.title}
                            </h3>

                            <div className="flex items-center text-brand font-bold text-sm group-hover:underline">
                                Leer más <ArrowUpRight className="ml-1 w-4 h-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button className="px-8 py-3 bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-lg">
                        Ver todas las publicaciones
                    </button>
                </div>
            </div>
        </section>
    );
};
