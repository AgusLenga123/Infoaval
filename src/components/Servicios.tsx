'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from './SectionHeader';
import {
    BookOpen,
    Wrench,
    PenTool,
    Layers,
    Factory,
    MapPin,
    Signal,
    GraduationCap,
    Layout,
    X,
    CheckCircle2
} from 'lucide-react';

export const Servicios = () => {
    const { dict, setSelectedService: setSelectedServiceInForm } = useLanguage();
    const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(null);

    const icons = [
        BookOpen,
        Wrench,
        PenTool,
        Layers,
        Factory,
        MapPin,
        Signal,
        GraduationCap,
        Layout
    ];

    const toggleModal = (index: number | null) => {
        setSelectedServiceIndex(index);
        if (index !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    };

    return (
        <section id="servicios" className="py-24 bg-white dark:bg-slate-950">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Nuestra Expertiz"
                    title={dict.servicios.title}
                    subtitle="Ofrecemos un abanico completo de servicios para cubrir todas las necesidades de su ecosistema SAP."
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dict.servicios.items.map((service, i) => {
                        const Icon = icons[i] || BookOpen;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="flex flex-col items-center p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-brand-border group hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all duration-500 text-center"
                            >
                                <div className="mb-6 p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-brand group-hover:bg-brand group-hover:text-white transition-all duration-500 ring-1 ring-brand/10 transform group-hover:scale-110">
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 min-h-[3.5rem] flex items-center justify-center uppercase tracking-tight leading-snug">
                                    {service.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 flex-grow">
                                    {service.description}
                                </p>
                                <button
                                    onClick={() => toggleModal(i)}
                                    className="px-6 py-2 border-2 border-brand text-brand font-bold rounded-lg hover:bg-brand hover:text-white transition-all duration-300 text-sm uppercase tracking-wider shadow-sm"
                                >
                                    {dict.servicios.verMas}
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedServiceIndex !== null && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => toggleModal(null)}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
                        >
                            <button
                                onClick={() => toggleModal(null)}
                                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-brand transition-colors z-10"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="p-8 md:p-16">
                                <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-8 mb-10">
                                    <div className="w-20 h-20 bg-brand/10 rounded-3xl flex items-center justify-center text-brand flex-shrink-0">
                                        {React.createElement(icons[selectedServiceIndex] || BookOpen, { className: "w-10 h-10" })}
                                    </div>
                                    <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">
                                        {dict.servicios.items[selectedServiceIndex].title}
                                    </h2>
                                </div>

                                <div className="space-y-10">
                                    <div className="prose prose-slate dark:prose-invert max-w-none">
                                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                            {dict.servicios.items[selectedServiceIndex].description}
                                        </p>
                                        <div className="h-px w-full bg-brand-border my-8" />
                                        <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                                            {dict.servicios.items[selectedServiceIndex].detailedDescription}
                                        </p>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-white/5 p-8 rounded-[2rem] border border-brand-border">
                                        {dict.servicios.items[selectedServiceIndex].highlights?.map((item: string, idx: number) => (
                                            <div key={idx} className="flex items-start space-x-4">
                                                <div className="mt-1 bg-brand text-white p-1 rounded-full flex-shrink-0">
                                                    <CheckCircle2 className="w-4 h-4" />
                                                </div>
                                                <span className="text-base font-bold text-slate-900 dark:text-white">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6">
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                                        ¿Necesita una solución personalizada? Contáctenos.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setSelectedServiceInForm(dict.servicios.items[selectedServiceIndex].title);
                                            toggleModal(null);
                                            window.location.href = '#contacto';
                                        }}
                                        className="w-full sm:w-auto px-10 py-5 bg-brand hover:bg-brand-light text-white font-black uppercase tracking-widest text-sm rounded-2xl shadow-xl shadow-brand/30 transition-all active:scale-95 group"
                                    >
                                        Solicitar Presupuesto
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};
