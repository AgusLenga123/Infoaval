'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from './SectionHeader';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contacto = () => {
    const { dict, selectedService } = useLanguage();
    const [subject, setSubject] = useState('');

    useEffect(() => {
        if (selectedService) {
            setSubject(selectedService);
        }
    }, [selectedService]);

    const contactInfo = [
        { icon: Phone, title: 'Teléfono', details: '+54 11 4806-0565', href: 'tel:+541148060565' },
        { icon: Mail, title: 'Email', details: 'info@infoaval.com.ar', href: 'mailto:info@infoaval.com.ar' },
        { icon: MapPin, title: 'Ubicación', details: 'Vuelta de Obligado 2596, CABA', href: '#' },
    ];

    return (
        <section id="contacto" className="py-24 bg-slate-50 dark:bg-slate-900 border-t border-brand-border">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Contacto"
                    title={dict.nav.contacto}
                    subtitle="Estamos listos para potenciar su negocio. Envíenos un mensaje y un consultor se pondrá en contacto a la brevedad."
                />

                <div className="grid lg:grid-cols-3 gap-12 mb-20">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Información Corporativa</h3>
                        {contactInfo.map((info, i) => (
                            <motion.a
                                key={i}
                                href={info.href}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-brand-border hover:border-brand/40 transition-all group shadow-sm"
                            >
                                <div className="w-12 h-12 bg-brand/5 dark:bg-brand/10 rounded-xl flex items-center justify-center mr-6 group-hover:bg-brand transition-colors">
                                    <info.icon className="w-6 h-6 text-brand group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{info.title}</p>
                                    <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">{info.details}</p>
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2.5rem] border border-brand-border shadow-xl shadow-brand/5"
                    >
                        <form className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-widest ml-1">Nombre</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-slate-800 dark:text-white font-medium shadow-sm"
                                    placeholder="Ej: Juan Pérez"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-widest ml-1">Email Corporativo</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-slate-800 dark:text-white font-medium shadow-sm"
                                    placeholder="juan@empresa.com"
                                />
                            </div>
                            <div className="md:col-span-2 space-y-3">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-widest ml-1">Asunto / Servicio de Interés</label>
                                <div className="relative">
                                    <select
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-slate-800 dark:text-white font-medium shadow-sm appearance-none"
                                    >
                                        <option value="">Seleccione un servicio</option>
                                        {dict.servicios.items.map((service, idx) => (
                                            <option key={idx} value={service.title}>{service.title}</option>
                                        ))}
                                        <option value="Otro">Otro requerimiento</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                    </div>
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-3">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-widest ml-1">Mensaje</label>
                                <textarea
                                    rows={5}
                                    required
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-slate-800 dark:text-white font-medium shadow-sm"
                                    placeholder="¿En qué podemos ayudarle?"
                                ></textarea>
                            </div>
                            <div className="md:col-span-2 mt-4">
                                <button
                                    type="submit"
                                    className="w-full py-5 bg-brand hover:bg-brand-light text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-brand/20 transition-all duration-300 flex items-center justify-center space-x-3 active:scale-[0.98]"
                                >
                                    <span>Enviar Mensaje</span>
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>

                {/* Google Maps Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-full h-[450px] rounded-[2.5rem] overflow-hidden border border-brand-border shadow-2xl relative"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.503468037326!2d-58.45524672346617!3d-34.56610745672584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb5da42967677%3A0xc392e213038a8f94!2sVuelta%20de%20Obligado%202596%2C%20C1428%20ADP%2C%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1705963806000!5m2!1ses-419!2sar"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="grayscale dark:invert opacity-80"
                    ></iframe>
                    <div className="absolute bottom-6 left-6 right-6 md:right-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-brand-border shadow-xl">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1">Nuestra Oficina</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Vuelta de Obligado 2596, C1428ADP, Buenos Aires, Argentina</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
