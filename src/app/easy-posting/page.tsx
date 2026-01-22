'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import { CheckCircle2, FileSpreadsheet, Zap, ShieldCheck, Database, Layout, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EasyPostingPage() {
    const { dict } = useLanguage();

    const advantages = [
        "Disminución considerable del tiempo necesario para cargas masivas",
        "Validaciones de SAP previas a la contabilización",
        "Admite impuestos, retenciones y CAI de Argentina",
        "Manejo de cargas masivas de documentos contables",
        "No existe la necesidad de convertir el archivo a un formato específico",
        "Admite documentos contables de hasta 999 posiciones",
        "Permite la utilización de un archivo Excel con varias hojas, incluyendo fórmulas de cálculos",
        "Generación de logs detallados",
        "Programa de fácil utilización",
        "Empleo de BAPIs de SAP"
    ];

    return (
        <main className="min-h-screen bg-white dark:bg-slate-950 overflow-hidden">
            <Navbar />

            {/* Hero Section Solution */}
            <section className="pt-40 pb-20 relative">
                <div className="absolute inset-0 bg-brand/5 dark:bg-brand/10 skew-y-3 origin-top-right -z-10" />
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link
                            href="/#soluciones"
                            className="inline-flex items-center space-x-2 text-slate-500 hover:text-brand transition-colors font-bold uppercase tracking-widest text-xs group"
                        >
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-brand-border flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all shadow-sm">
                                <ArrowLeft className="w-4 h-4" />
                            </div>
                            <span>Volver a Soluciones</span>
                        </Link>
                    </motion.div>

                    <div className="max-w-4xl mx-auto text-center">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-brand uppercase bg-brand/10 rounded-full border border-brand/20"
                        >
                            Solución Propia Infoaval
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tight leading-tight"
                        >
                            CONTABILIZACIÓN DE EXCEL A SAP EN FORMA AUTOMÁTICA
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium"
                        >
                            Proveemos un desarrollo en ABAP capaz de contabilizar en SAP en forma directa desde un archivo Excel, optimizando sus procesos de carga de datos.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Core Features / Advantages */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
                                Ventajas Competitivas
                            </h2>
                            <div className="space-y-6">
                                {advantages.map((advantage, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-start space-x-4"
                                    >
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 bg-brand rounded-full flex items-center justify-center text-white">
                                            <CheckCircle2 className="w-4 h-4" />
                                        </div>
                                        <p className="text-lg text-slate-700 dark:text-slate-300 font-medium">
                                            {advantage}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-brand/20 blur-[120px] rounded-full -z-10" />
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { icon: FileSpreadsheet, label: "Excel Nativo", desc: "Sin conversiones de formato" },
                                    { icon: Zap, label: "Alta Velocidad", desc: "Cargas masivas en segundos" },
                                    { icon: ShieldCheck, label: "Seguridad", desc: "Basado en BAPIs oficiales" },
                                    { icon: Database, label: "Capacidad", desc: "Hasta 999 posiciones" }
                                ].map((card, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-brand-border shadow-xl hover:border-brand/40 transition-colors"
                                    >
                                        <card.icon className="w-10 h-10 text-brand mb-4" />
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-2">{card.label}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{card.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-brand px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
                        ¿Listo para automatizar sus cargas en SAP?
                    </h2>
                    <p className="text-xl text-brand-light/90 mb-12">
                        Solicite una demostración personalizada y descubra cómo Infoaval Easy Posting puede transformar su departamento contable.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/#contacto"
                            className="w-full sm:w-auto px-10 py-5 bg-white text-brand font-black uppercase tracking-widest rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                        >
                            Solicitar Demo
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/#soluciones"
                            className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border-2 border-white/20 font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
                        >
                            Ver otras soluciones
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
