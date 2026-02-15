'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Database, FileText, Upload, LogIn, FolderOpen, BookOpen, Calendar } from 'lucide-react';

const iconMap = {
    Database,
    FileText,
    Upload,
    LogIn,
    FolderOpen,
    BookOpen,
    Calendar,
};

interface LinkCardProps {
    title: string;
    description: string;
    url: string;
    iconName: string;
    gradient: string;
    index: number;
}

export default function LinkCard({
    title,
    description,
    url,
    iconName,
    gradient,
    index,
}: LinkCardProps) {
    const Icon = iconMap[iconName as keyof typeof iconMap] || FileText;

    return (
        <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
        >
            <div className="relative h-full glass-card rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:bg-white/20">
                {/* Gradient Background */}
                <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-4 flex items-center justify-between">
                        <div
                            className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                        >
                            <Icon className="w-6 h-6 text-white" />
                        </div>
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-display font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                        {title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>

                    {/* Hover Indicator */}
                    <div className="mt-4 flex items-center text-red-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        Buka Portal
                        <svg
                            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-red-200/20 to-pink-200/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            </div>
        </motion.a>
    );
}
