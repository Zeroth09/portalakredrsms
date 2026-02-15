export interface DocumentLink {
    id: string;
    title: string;
    description: string;
    url: string;
    iconName: string;
    gradient: string;
}

export const documentLinks: DocumentLink[] = [
    {
        id: 'upload-2025',
        title: 'Upload Dokumen 2025-2026',
        description: 'Portal upload dokumen untuk periode 2025-2026',
        url: 'https://drive.google.com/drive/folders/1qlQqvUujugMQwQwPOM5bYAs9S-_RstVA?usp=drive_link',
        iconName: 'Upload',
        gradient: 'from-pink-500 via-red-400 to-rose-300',
    },
    {
        id: 'sidokar',
        title: 'Akses Sidokar',
        description: 'Sistem Informasi Dokumen Akreditasi Rumah Sakit',
        url: 'https://sidokar.rsjmutiarasukma.id/login.php',
        iconName: 'LogIn',
        gradient: 'from-red-500 via-pink-500 to-rose-400',
    },
    {
        id: 'standar-2024', // Reverted ID to 2024
        title: 'Standar Akreditasi Kemenkes 2024', // Reverted to 2024
        description: 'Standar akreditasi terbaru berdasarkan Kemenkes 2024',
        url: 'https://drive.google.com/drive/folders/16pFPflCmbEfRyIzJV6Anm0xRWrw9GVJR?usp=drive_link',
        iconName: 'BookOpen',
        gradient: 'from-rose-500 via-pink-400 to-red-300',
    },
    {
        id: 'standar-pokja',
        title: 'Standar dan EP per POKJA',
        description: 'Standar dan Elemen Penilaian per Kelompok Kerja',
        url: '/standar-ep',
        iconName: 'FolderOpen',
        gradient: 'from-rose-600 via-red-400 to-pink-300',
    },
    {
        id: 'buku-saku',
        title: 'Buku Saku Akreditasi',
        description: 'Panduan ringkas akreditasi rumah sakit',
        url: '/documents/buku-saku.pdf',
        iconName: 'BookOpen', // Reusing BookOpen icon
        gradient: 'from-orange-500 via-red-400 to-pink-400',
    },
    {
        id: 'db-2022',
        title: 'Database Dokumen 2022',
        description: 'Arsip lengkap dokumen akreditasi tahun 2022',
        url: 'https://drive.google.com/drive/folders/12_22YztWEZ3ye0NiBihBQhfjYOohqbm7?usp=sharing',
        iconName: 'Database',
        gradient: 'from-red-500 via-red-400 to-pink-400',
    },
    {
        id: 'pps-2024',
        title: 'Dokumen PPS 2024',
        description: 'Dokumen Pencegahan dan Pengendalian Infeksi 2024',
        url: 'https://drive.google.com/drive/folders/1oJkedv1AQ2x3mqTh3rrpBmbcED8sHV5q',
        iconName: 'FileText',
        gradient: 'from-red-600 via-rose-400 to-pink-300',
    },
];
