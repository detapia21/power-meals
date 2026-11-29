'use client'

import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import { NAV_LINKS, EMAIL, INSTAGRAM_URL, FACEBOOK_URL, whatsappLink } from "@/lib/site";

export default function Footer(){
    return(
        <>
            <footer className="bg-green-950 text-gray-300 py-10">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <Image
                            src="/logo.jpg"
                            alt="Meal Prep saludable"
                            width={80}
                            height={80}
                            className="object-cover rounded-2xl shadow-lg"
                            priority
                        />
                    <h2 className="text-2xl font-bold text-white">Power Meals</h2>
                    <p className="mt-2 text-gray-400">
                        Come bien, vive mejor.
                    </p>
                    </div>

                    {/* Links */}
                    <div>
                    <h3 className="text-white font-semibold mb-3">Navegación</h3>
                    <ul className="space-y-2">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}><Link href={link.href} className="hover:text-brand-green">{link.label}</Link></li>
                        ))}
                    </ul>
                    </div>

                    {/* Contact */}
                    <div>
                    <h3 className="text-white font-semibold mb-3">Contacto</h3>
                    <p>Email: <a href={`mailto:${EMAIL}`} className="hover:text-brand-green">{EMAIL}</a></p>
                    <p className="flex justify-start gap-4 mt-2">
                        <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" text-green-600 hover:text-green-700"
                        >
                            <FaWhatsapp size={40} />
                            <span className="mt-2 font-semibold">WhatsApp</span>
                        </a>
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className=" text-pink-500 hover:text-pink-600"
                        >
                            <FaInstagram size={40} />
                            <span className="mt-2 font-semibold">Instagram</span>
                        </a>
                        <a
                            href={FACEBOOK_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className=" text-blue-600 hover:text-blue-700"
                        >
                            <FaFacebook size={40} />
                            <span className="mt-2 font-semibold">Facebook</span>
                        </a>
                    </p>
                    <p className="mt-4 text-gray-500">© {new Date().getFullYear()} Power Meals. Todos los derechos reservados.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}