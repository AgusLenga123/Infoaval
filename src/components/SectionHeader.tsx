'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    badge?: string;
    centered?: boolean;
    light?: boolean;
}

export const SectionHeader = ({ title, subtitle, badge, centered = true, light = false }: SectionHeaderProps) => {
    return (
        <div className={cn(
            "mb-16",
            centered ? "text-center mx-auto max-w-3xl" : "text-left"
        )}>
            {badge && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-brand uppercase bg-brand/10 rounded-full border border-brand/20"
                >
                    {badge}
                </motion.span>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={cn(
                    "text-4xl md:text-5xl font-bold mb-6 tracking-tight",
                    light ? "text-white" : "text-slate-900 dark:text-white"
                )}
            >
                {title}
            </motion.h2>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className={cn(
                        "text-lg leading-relaxed",
                        light ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
                    )}
                >
                    {subtitle}
                </motion.p>
            )}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className={cn(
                    "h-1 w-20 bg-brand mt-6",
                    centered && "mx-auto"
                )}
            />
        </div>
    );
};
