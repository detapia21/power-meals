'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, whatsappLink } from "@/lib/site";

export default function Navigation(){
    
    const [open, setOpen] = useState(false);

    return(
        <>
            <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold text-brand-green">
                        <Image
                            src="/logo.jpg"
                            alt="Meal Prep saludable"
                            width={50}
                            height={50}
                            className="object-cover rounded-2xl shadow-lg"
                            priority
                        />
                    </Link>

                    {/* Desktop menu */}
                    <div className="hidden md:flex space-x-8">
                        {NAV_LINKS.map((link) => (
                            <Link key={link.href} href={link.href} className="text-gray-700 hover:text-brand-green">{link.label}</Link>
                        ))}
                        <a
                            href={whatsappLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-brand-green text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition"
                        >
                        Haz tu pedido
                        </a>
                    </div>
                    {/* Mobile button */}
                    <button
                        className="md:hidden text-gray-700 w-11 h-11 flex items-center justify-center"
                        aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X size={28} /> : <Menu size={28} />}
                    </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {open && (
                    <div className="md:hidden bg-white shadow-md">
                    {/* Al tocar un enlace se cierra el menú */}
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="block px-4 py-3 text-gray-700 hover:bg-gray-100"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 bg-brand-green text-white rounded-lg m-2 text-center hover:bg-brand-dark"
                    >
                        Haz tu pedido
                    </a>
                    </div>
                )}
            </nav>
        </>
    );
}