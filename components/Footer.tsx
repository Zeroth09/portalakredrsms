'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-red-900 text-white py-12 mt-20">
            {/* Top Wave */}
            <div className="absolute top-0 left-0 right-0 transform -translate-y-full">
                <svg
                    className="w-full h-12 sm:h-16 text-gray-900"
                    viewBox="0 0 1440 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-display font-bold mb-4 bg-gradient-to-r from-white to-red-200 bg-clip-text text-transparent">
                            Portal Akreditasi
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Sistem informasi terpadu untuk akses dokumen akreditasi RS Mutiara Sukma.
                            Memudahkan pengelolaan dan monitoring standar akreditasi Kemenkes 2024.
                        </p>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h4 className="text-lg font-semibold mb-4 text-red-300">Kontak</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                <p className="text-gray-300 text-sm">
                                    Nusa Tenggara Barat, Kec. Mataram, Kab. Mataram, NTB 83112
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-red-400 flex-shrink-0" />
                                <a
                                    href="https://wa.me/6287765315859"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 text-sm hover:text-white transition-colors"
                                >
                                    087765315859
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Developer Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h4 className="text-lg font-semibold mb-4 text-red-300">Dikembangkan Oleh</h4>
                        <div className="glass-card rounded-lg p-4 bg-white/5 border-white/10">
                            <a
                                href="https://webinstant.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group"
                            >
                                <div className="text-xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent group-hover:from-red-300 group-hover:to-pink-300 transition-all">
                                    WebInstant.id
                                </div>
                                <p className="text-gray-400 text-sm mt-1">
                                    Professional Web Development Solutions
                                </p>
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm text-center sm:text-left">
                            © {currentYear} RS Mutiara Sukma. All rights reserved.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span>Powered by</span>
                            <span className="font-semibold text-red-400">Next.js</span>
                            <span>•</span>
                            <span className="font-semibold text-red-400">Tailwind CSS</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
