'use client';

import { useState } from 'react';
import { FileText, Search, Menu, X, ChevronRight, Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface StandarEpViewerProps {
    files: string[];
}

export default function StandarEpViewer({ files }: StandarEpViewerProps) {
    const [selectedFile, setSelectedFile] = useState<string | null>(files.length > 0 ? files[0] : null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Filter files based on search
    const filteredFiles = files.filter(file =>
        file.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-80px)] bg-white/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/40 shadow-2xl relative">
            {/* Mobile Sidebar Toggle */}
            <button
                className="md:hidden absolute top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md text-gray-700"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Sidebar */}
            <div className={`
        absolute md:relative z-40 w-full md:w-80 h-full bg-white/80 backdrop-blur-md border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-0 md:border-r-0 md:overflow-hidden'}
      `}>
                {/* Sidebar Header */}
                <div className="p-4 border-b border-gray-100 bg-white/50">
                    <h2 className="font-bold text-gray-800 mb-2">Daftar Dokumen</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari Pokja/Dokumen..."
                            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* File List */}
                <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                    {filteredFiles.length > 0 ? (
                        <div className="space-y-1">
                            {filteredFiles.map(file => (
                                <button
                                    key={file}
                                    onClick={() => {
                                        setSelectedFile(file);
                                        // On mobile, close sidebar after selection
                                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                                    }}
                                    className={`
                    w-full text-left px-4 py-3 rounded-lg flex items-center justify-between group transition-all duration-200
                    ${selectedFile === file
                                            ? 'bg-gradient-to-r from-red-50 to-pink-50 text-red-700 border border-red-100 shadow-sm'
                                            : 'hover:bg-gray-50 text-gray-700 hover:text-gray-900'}
                  `}
                                >
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <div className={`
                      p-2 rounded-lg transition-colors
                      ${selectedFile === file ? 'bg-white text-red-500 shadow-sm' : 'bg-gray-100 text-gray-500 group-hover:bg-white group-hover:shadow-sm'}
                    `}>
                                            <FileText size={18} />
                                        </div>
                                        <span className="font-medium truncate">{file.replace('.pdf', '')}</span>
                                    </div>
                                    {selectedFile === file && <ChevronRight size={16} className="text-red-400" />}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-400">
                            <p>Tidak ada dokumen ditemukan</p>
                        </div>
                    )}
                </div>

                {/* Toggle Sidebar Button (Desktop) */}
                <button
                    className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-white border border-gray-200 rounded-l-md items-center justify-center shadow-md z-50 hover:bg-gray-50 text-gray-500"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    style={{ right: isSidebarOpen ? '0' : '-24px' }}
                >
                    <ChevronRight size={14} className={`transform transition-transform ${isSidebarOpen ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* Main Content (PDF Viewer) */}
            <div className="flex-1 h-full bg-gray-50 flex flex-col relative">
                {selectedFile ? (
                    <>
                        {/* Toolbar */}
                        <div className="h-14 bg-white border-b border-gray-200 px-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-gray-800 truncate max-w-[200px] sm:max-w-md">
                                    {selectedFile}
                                </h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href={`/documents/standar-ep/${selectedFile}`}
                                    download
                                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Download"
                                >
                                    <Download size={18} />
                                </a>
                                <a
                                    href={`/documents/standar-ep/${selectedFile}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Open in New Tab"
                                >
                                    <ExternalLink size={18} />
                                </a>
                            </div>
                        </div>

                        {/* PDF Viewer */}
                        <div className="flex-1 w-full h-full p-4">
                            <iframe
                                key={selectedFile}
                                src={`/documents/standar-ep/${encodeURIComponent(selectedFile)}`}
                                className="w-full h-full rounded-xl border border-gray-200 shadow-inner bg-white"
                                title="PDF Viewer"
                            />
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <FileText size={48} className="mb-4 opacity-50" />
                        <p>Pilih dokumen dari sidebar untuk melihat</p>
                    </div>
                )}
            </div>
        </div>
    );
}
