import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../../assets/images/dlt_systems_logo.svg";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <nav className="flex items-center justify-between py-4">
                    {/* LOGO */}
                    <a href="#hero" className="flex items-center">
                        <img src={logo} alt="DLT Systems" className="h-12 rounded-lg" />
                    </a>
                    {/* MENU DESKTOP */}
                    {/* MENU DESKTOP (aparece somente no md pra cima) */}
                    <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                        <li>
                            <a href="#home" className="hover:text-blue-600 transition">
                                Início
                            </a>
                        </li>
                        <li>
                            <a href="#services" className="hover:text-blue-600 transition">
                                Serviços
                            </a>
                        </li>
                        <li>
                            <a href="#portfolio" className="hover:text-blue-600 transition">
                                Portfólio
                            </a>
                        </li>
                        <li>
                            <a href="#contact" className="hover:text-blue-600 transition">
                                Contato
                            </a>
                        </li>
                    </ul>

                    {/* TÍTULO MOBILE (aparece só quando for menor que md) */}
                    <div className="block md:hidden">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-0">
                            DLT Systems
                        </h1>
                        <p className="text-xs text-gray-600 font-light tracking-wide">Soluções em Tecnologia</p>
                    </div>

                    {/* ÍCONES - DESKTOP */}
                    <ul className="hidden md:flex items-center gap-4">
                        <li>
                            <a
                                className="text-gray-600 hover:text-blue-600 text-xl transition"
                                href="https://www.facebook.com/dilsinei.lucioteixeira"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaFacebookF />
                            </a>
                        </li>

                        <li>
                            <a
                                className="text-gray-600 hover:text-blue-600 text-xl transition"
                                href="https://www.linkedin.com/in/dilsineilucio/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin />
                            </a>
                        </li>

                        <li>
                            <a
                                className="text-gray-600 hover:text-green-600 text-xl transition"
                                href="https://api.whatsapp.com/send?phone=5531995678465&text=Olá!%20Gostaria%20de%20solicitar%20orçamento"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaWhatsapp />
                            </a>
                        </li>
                    </ul>

                    {/* BOTÃO MOBILE */}
                    <button className="md:hidden text-gray-700 text-3xl" onClick={() => setOpen(true)}>
                        <HiMenu />
                    </button>
                </nav>
            </div>

            {/* MENU MOBILE ANIMADO */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-0 right-0 w-64 h-full bg-white shadow-2xl z-50 p-6 flex flex-col"
                    >
                        <button className="text-3xl mb-6 text-gray-700 self-end" onClick={() => setOpen(false)}>
                            <HiX />
                        </button>

                        <ul className="flex flex-col gap-6 text-lg text-gray-700">
                            <li>
                                <a href="#home" onClick={() => setOpen(false)}>
                                    Início
                                </a>
                            </li>
                            <li>
                                <a href="#services" onClick={() => setOpen(false)}>
                                    Serviços
                                </a>
                            </li>
                            <li>
                                <a href="#portfolio" onClick={() => setOpen(false)}>
                                    Portfólio
                                </a>
                            </li>
                            <li>
                                <a href="#contact" onClick={() => setOpen(false)}>
                                    Contato
                                </a>
                            </li>
                        </ul>

                        <div className="border-t mt-6 pt-6">
                            <p className="text-gray-500 mb-3">Redes sociais</p>

                            <ul className="flex gap-4 text-2xl">
                                <li>
                                    <a
                                        className="text-gray-600 hover:text-blue-600"
                                        href="https://www.facebook.com/dilsinei.lucioteixeira"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaFacebookF />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        className="text-gray-600 hover:text-blue-600"
                                        href="https://www.linkedin.com/in/dilsineilucio/"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaLinkedin />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        className="text-gray-600 hover:text-green-600"
                                        href="https://api.whatsapp.com/send?phone=5531995678465&text=Olá!%20Gostaria%20de%20solicitar%20orçamento"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FaWhatsapp />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
