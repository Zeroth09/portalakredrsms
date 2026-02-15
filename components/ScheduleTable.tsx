'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Filter } from 'lucide-react';
import { scheduleData } from '@/lib/schedule';

export default function ScheduleTable() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPokja, setSelectedPokja] = useState('All');

    // Filter data
    const filteredData = scheduleData.filter((item) => {
        const matchesSearch = item.pokja.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPokja = selectedPokja === 'All' || item.pokja === selectedPokja;
        return matchesSearch && matchesPokja;
    });

    // Get unique Pokja for filter dropdown
    const pokjaList = ['All', ...Array.from(new Set(scheduleData.map((item) => item.pokja)))];

    const months = [
        { name: 'Januari', key: 'januari' },
        { name: 'Februari', key: 'februari' },
        { name: 'Maret', key: 'maret' },
        { name: 'April', key: 'april' },
        { name: 'Mei', key: 'mei' },
        { name: 'Juni', key: 'juni' },
    ];

    return (
        <div className="w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-display font-bold gradient-text mb-2">
                        Target Jadwal Bulanan
                    </h2>
                    <p className="text-gray-600">
                        Timeline target akreditasi Januari - Juni
                    </p>
                </div>

                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari Pokja..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-full sm:w-64"
                        />
                    </div>

                    {/* Filter */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select
                            value={selectedPokja}
                            onChange={(e) => setSelectedPokja(e.target.value)}
                            className="pl-10 pr-8 py-2 rounded-lg border border-gray-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none w-full sm:w-48 cursor-pointer"
                        >
                            {pokjaList.map((pokja) => (
                                <option key={pokja} value={pokja}>
                                    {pokja === 'All' ? 'Semua Pokja' : pokja}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline Grid */}
            <div className="glass-card rounded-2xl overflow-hidden border border-white/20 shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gradient-to-r from-red-500 to-pink-500 text-white">
                                <th className="p-4 rounded-tl-xl w-32 font-semibold">POKJA</th>
                                {months.map((month) => (
                                    <th key={month.key} className="p-4 font-semibold min-w-[200px]">
                                        {month.name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredData.map((item, index) => (
                                <motion.tr
                                    key={item.pokja}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-red-50/50 transition-colors"
                                >
                                    {/* Pokja Name */}
                                    <td className="p-4 font-bold text-gray-800 bg-white/30 sticky left-0 backdrop-blur-sm border-r border-gray-100">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-8 rounded-full bg-gradient-to-b from-red-400 to-pink-500" />
                                            {item.pokja}
                                        </div>
                                    </td>

                                    {/* Januari */}
                                    <td className="p-4 align-top">
                                        <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium border border-blue-100 shadow-sm">
                                            {item.januari}
                                        </div>
                                    </td>

                                    {/* Other Months */}
                                    {['februari', 'maret', 'april', 'mei', 'juni'].map((monthKey) => (
                                        <td key={monthKey} className="p-4 align-top">
                                            <div className="flex flex-wrap gap-2">
                                                {(item[monthKey as keyof typeof item] as string[]).map((task, i) => (
                                                    <span
                                                        key={i}
                                                        className="inline-block bg-white border border-gray-200 px-2 py-1 rounded text-sm text-gray-700 shadow-sm hover:shadow-md hover:border-red-200 transition-all cursor-default"
                                                    >
                                                        {task}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                    ))}
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredData.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>Tidak ada data Pokja yang ditemukan untuk "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
