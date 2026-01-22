'use client';

import React from 'react';
import Link from 'next/link';
import { Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-slate-950 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="#inicio" className="flex items-center space-x-2 mb-6">
                            <div className="bg-brand w-10 h-10 flex items-center justify-center rounded-sm">
                                <span className="text-white font-bold text-xs leading-none text-center">
                                    INFO<br />AVAL
                                </span>
                            </div>
                            <span className="font-bold text-xl tracking-tight">INFOAVAL</span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Expertos en consultoría SAP con mas de 20 años de trayectoria impulsando la transformación digital de las empresas líderes.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-lg font-bold mb-6">Navegación</h4>
                        <ul className="space-y-4">
                            {['Inicio', 'Nosotros', 'Soluciones', 'Servicios', 'Prensa', 'Contacto'].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-brand transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-lg font-bold mb-6">Soluciones</h4>
                        <ul className="space-y-4">
                            {['SAP S/4HANA', 'Analytics & Cloud', 'SAP Business Suite', 'Customer Experience', 'Fiori Apps', 'AMS Services'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-400 hover:text-brand transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-lg font-bold mb-6">Newsletter</h4>
                        <p className="text-slate-400 mb-6">Suscríbase para recibir las últimas tendencias en tecnología SAP.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Su email"
                                className="w-full px-4 py-4 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/50 transition-all text-white"
                            />
                            <button className="absolute right-2 top-2 px-4 py-2 bg-brand rounded-lg text-sm font-bold">Unirse</button>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Infoaval. Todos los derechos reservados.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Aviso Legal</a>
                        <a href="#" className="hover:text-white">Privacidad</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="mt-6 md:mt-0 w-10 h-10 bg-brand rounded-full flex items-center justify-center hover:bg-brand-light transition-all transform hover:-translate-y-1"
                    >
                        <ArrowUp className="w-5 h-5 text-white" />
                    </button>
                </div>
            </div>
        </footer>
    );
};
