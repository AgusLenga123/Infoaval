'use client';

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Nosotros } from "@/components/Nosotros";
import { Soluciones } from "@/components/Soluciones";
import { Servicios } from "@/components/Servicios";
import { Clientes } from "@/components/Clientes";
import { Prensa } from "@/components/Prensa";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <Nosotros />
      <Soluciones />
      <Servicios />
      <Clientes />
      <Prensa />
      <Contacto />
      <Footer />
    </main>
  );
}
