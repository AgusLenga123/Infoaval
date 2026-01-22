'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

export const Navbar = () => {
    const { locale, setLocale, dict } = useLanguage();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { id: 'inicio', label: dict.nav.inicio },
        { id: 'nosotros', label: dict.nav.nosotros },
        { id: 'soluciones', label: dict.nav.soluciones },
        { id: 'servicios', label: dict.nav.servicios },
        { id: 'clientes', label: dict.nav.clientes },
        { id: 'prensa', label: dict.nav.prensa },
        { id: 'contacto', label: dict.nav.contacto },
    ];

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-3 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-brand-border shadow-md"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="#inicio" className="flex items-center space-x-2">
                    <div className="bg-brand w-10 h-10 flex items-center justify-center rounded-sm">
                        <span className="text-white font-bold text-xs leading-none text-center">
                            INFO<br />AVAL
                        </span>
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:block text-brand">
                        INFOAVAL
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.id}
                            href={`#${link.id}`}
                            className="text-sm font-medium transition-colors hover:text-brand text-slate-700 dark:text-slate-200"
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Language Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                            className="flex items-center space-x-2 text-sm font-medium transition-colors hover:text-brand text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 rounded-full border border-brand-border"
                        >
                            <Globe className="w-4 h-4 text-brand" />
                            <span className="uppercase flex items-center gap-2">
                                {languages.find(l => l.code === locale)?.flag} {locale}
                            </span>
                            <ChevronDown className={cn("w-3 h-3 transition-transform", isLangMenuOpen && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                            {isLangMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-brand-border rounded-lg shadow-xl py-2 overflow-hidden"
                                >
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => {
                                                setLocale(lang.code as any);
                                                setIsLangMenuOpen(false);
                                            }}
                                            className={cn(
                                                "w-full text-left px-4 py-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group/lang",
                                                locale === lang.code ? "text-brand font-bold bg-brand/5" : "text-slate-700 dark:text-slate-300"
                                            )}
                                        >
                                            <span className="flex items-center gap-3">
                                                <span className="text-lg">{lang.flag}</span>
                                                <span>{lang.name}</span>
                                            </span>
                                            {locale === lang.code && <div className="w-1.5 h-1.5 rounded-full bg-brand" />}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div className="lg:hidden flex items-center space-x-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-slate-900 dark:text-white"
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white dark:bg-slate-900 border-b border-brand-border overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.id}
                                    href={`#${link.id}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-slate-800 dark:text-slate-200 hover:text-brand"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-brand-border">
                                <p className="text-xs font-semibold uppercase text-slate-400 mb-3 ml-1">Idioma / Language</p>
                                <div className="flex flex-wrap gap-3">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => {
                                                setLocale(lang.code as any);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className={cn(
                                                "px-4 py-2 rounded-xl text-sm font-bold border transition-all flex items-center gap-2",
                                                locale === lang.code
                                                    ? "bg-brand text-white border-brand shadow-lg shadow-brand/20"
                                                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent"
                                            )}
                                        >
                                            <span className="text-base">{lang.flag}</span>
                                            <span>{lang.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
