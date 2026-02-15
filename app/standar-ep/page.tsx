import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import StandarEpViewer from '@/components/StandarEpViewer';

// Server Component
export default function StandarEpPage() {
    const documentsDir = path.join(process.cwd(), 'public', 'documents', 'standar-ep');

    // Baca file dari direktori
    let files: string[] = [];
    try {
        if (fs.existsSync(documentsDir)) {
            files = fs.readdirSync(documentsDir).filter(file => file.toLowerCase().endsWith('.pdf'));
        }
    } catch (error) {
        console.error('Error reading documents directory:', error);
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 relative overflow-hidden flex flex-col">
            {/* Background Decorations */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-200/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-200/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col h-screen">
                {/* Header */}
                <div className="mb-4 shrink-0 flex items-center justify-between">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center text-gray-600 hover:text-red-600 transition-colors mb-2 group text-sm"
                        >
                            <ArrowLeft className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" />
                            Kembali ke Beranda
                        </Link>
                        <h1 className="text-2xl font-display font-bold gradient-text">
                            Standar dan EP per POKJA
                        </h1>
                    </div>

                    <div className="hidden sm:block text-sm text-gray-500">
                        {files.length} Dokumen Tersedia
                    </div>
                </div>

                {/* Viewer Component */}
                <div className="flex-1 min-h-0">
                    <StandarEpViewer files={files} />
                </div>
            </div>
        </main>
    );
}
