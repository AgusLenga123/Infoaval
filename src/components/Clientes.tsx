'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

export const Clientes = () => {
    // Usando las URLs directas del sitio oficial de Infoaval para garantizar visibilidad
    const clientLogos = [
        { name: 'Mercado Libre', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-mercadolibre.png' },
        { name: 'Globant', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-globant.png' },
        { name: 'BMW', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-bmw.png' },
        { name: 'DHL', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-dhl.png' },
        { name: 'L\'Oréal', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-loreal.png' },
        { name: 'Molinos', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-molinos.png' },
        { name: 'SAP', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-sap.png' },
        { name: 'Swift', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-swift.png' },
        { name: 'Techint', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-techint.png' },
        { name: 'Toyota', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-toyota.png' },
        { name: 'Baggio', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-baggio.png' },
        { name: 'Cetrogar', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-cetrogar.png' },
        { name: 'DIRECTV', src: 'https://www.infoaval.com.ar/img/nuevosLogos/logo-directtv.png' },
    ];

    // Duplicamos el array para un loop infinito fluido
    const duplicatedLogos = [...clientLogos, ...clientLogos, ...clientLogos];

    return (
        <section id="clientes" className="py-24 bg-white dark:bg-slate-950 overflow-hidden border-y border-brand-border/50">
            <div className="container mx-auto px-6 mb-16">
                <SectionHeader
                    badge="Nuestros Clientes"
                    title="Confían en Nosotros"
                    subtitle="Empresas líderes que han transformado su operación de la mano de Infoaval."
                    centered={true}
                />
            </div>

            <div className="relative flex overflow-x-hidden group">
                <motion.div
                    className="flex whitespace-nowrap py-12 items-center"
                    animate={{
                        x: [0, -3000],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedLogos.map((client, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center px-16 md:px-24 min-w-[320px]"
                        >
                            <img
                                src={client.src}
                                alt={client.name}
                                className="h-20 md:h-32 w-auto object-contain brightness-100 hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </motion.div>

                {/* Gradient Masks */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10" />
            </div>
        </section>
    );
};
