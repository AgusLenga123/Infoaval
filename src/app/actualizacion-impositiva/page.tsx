'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ActualizacionImpositivaPage() {
    const { dict } = useLanguage();

    return (
        <main className="min-h-screen bg-white dark:bg-slate-950 pt-32 px-6">
            <Navbar />
            <div className="max-w-4xl mx-auto py-20">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-12"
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

                <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8">
                        Actualización Impositiva en SAP
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">
                        Estamos trabajando en el contenido detallado de esta solución. Pronto encontrará aquí toda la información técnica y funcional.
                    </p>
                </div>
            </div>
        </main>
    );
}
