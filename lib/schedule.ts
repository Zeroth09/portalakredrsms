export interface ScheduleItem {
    pokja: string;
    januari: string;
    februari: string[];
    maret: string[];
    april: string[];
    mei: string[];
    juni: string[];
}

export const scheduleData: ScheduleItem[] = [
    // Image 1
    {
        pokja: 'TKRS',
        januari: 'Pembahasan Anggota Tim',
        februari: ['TKRS 1', 'TKRS 2', 'TKRS 3', 'TKRS 3.1'],
        maret: ['TKRS 4', 'TKRS 5', 'TKRS 6'],
        april: ['TKRS 7', 'TKRS 7.1', 'TKRS 8', 'TKRS 9'],
        mei: ['TKRS 10', 'TKRS 11', 'TKRS 12'],
        juni: ['TKRS 13', 'TKRS 14', 'TKRS 15']
    },
    {
        pokja: 'KPS',
        januari: 'Pembahasan Anggota Tim',
        februari: ['KPS 1', 'KPS 2', 'KPS 3', 'KPS 4'],
        maret: ['KPS 5', 'KPS 6', 'KPS 7', 'KPS 8', 'KPS 8.1'],
        april: ['KPS 9', 'KPS 10', 'KPS 10.1', 'KPS 11', 'KPS 12'],
        mei: ['KPS 13', 'KPS 14', 'KPS 15', 'KPS 16'],
        juni: ['KPS 17', 'KPS 18', 'KPS 19']
    },
    {
        pokja: 'MFK',
        januari: 'Pembahasan Anggota Tim',
        februari: ['MFK 1', 'MFK 2', 'MFK 3'],
        maret: ['MFK 4', 'MFK 5', 'MFK 5.1'],
        april: ['MFK 6', 'MFK 7', 'MFK 8', 'MFK 8.1'],
        mei: ['MFK 8.2', 'MFK 8.2.1', 'MFK 8.3'],
        juni: ['MFK 9', 'MFK 10', 'MFK 11']
    },
    {
        pokja: 'PMKP',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PMKP 1', 'PMKP 2', 'PMKP 3'],
        maret: ['PMKP 4', 'PMKP 4.1'],
        april: ['PMKP 5', 'PMKP 6', 'PMKP 7'],
        mei: ['PMKP 8', 'PMKP 9'],
        juni: ['PMKP 10', 'PMKP 11']
    },
    {
        pokja: 'PPK',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PPK 1'],
        maret: ['PPK 2'],
        april: ['PPK 3'],
        mei: ['PPK 4', 'PPK 5'],
        juni: ['PPK 6']
    },
    {
        pokja: 'PROGNAS',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PROGNAS 1', 'PROGNAS 1.1'],
        maret: ['PROGNAS 2', 'PROGNAS 2.1', 'PROGNAS 2.2'],
        april: ['PROGNAS 3', 'PROGNAS 4', 'PROGNAS 4.1'],
        mei: ['PROGNAS 5', 'PROGNAS 5.1'],
        juni: ['PROGNAS 6', 'PROGNAS 6.1']
    },
    // Image 2
    {
        pokja: 'SKP',
        januari: 'Pembahasan Anggota Tim',
        februari: ['SKP 1', 'SKP 2'],
        maret: ['SKP 3', 'SKP 3.1'],
        april: ['SKP 4'],
        mei: ['SKP 5'],
        juni: ['SKP 6', 'SKP 6.1']
    },
    {
        pokja: 'KE',
        januari: 'Pembahasan Anggota Tim',
        februari: ['KE 1', 'KE 2'],
        maret: ['KE 3'],
        april: ['KE 4'],
        mei: ['KE 5'],
        juni: ['KE 6', 'KE 7']
    },
    {
        pokja: 'HPK',
        januari: 'Pembahasan Anggota Tim',
        februari: ['HPK 1', 'HPK 1.1', 'HPK 1.2'],
        maret: ['HPK 1.3', 'HPK 1.4', 'HPK 1.5'],
        april: ['HPK 2', 'HPK 2.1', 'HPK 2.2'],
        mei: ['HPK 3', 'HPK 4'],
        juni: ['HPK 4.1', 'HPK 4.2']
    },
    {
        pokja: 'PPI',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PPI 1', 'PPI 1.1', 'PPI 2', 'PPI 3'],
        maret: ['PPI 4', 'PPI 4.1', 'PPI 5', 'PPI 6'],
        april: ['PPI 7', 'PPI 7.1', 'PPI 7.2', 'PPI 8'],
        mei: ['PPI 9', 'PPI 10', 'PPI 10.1'],
        juni: ['PPI 11', 'PPI 11.1', 'PPI 12', 'PPI 13']
    },
    {
        pokja: 'MRMIK',
        januari: 'Pembahasan Anggota Tim',
        februari: ['MRMIK 1', 'MRMIK 2', 'MRMIK 2.1', 'MRMIK 2.2'],
        maret: ['MRMIK 3', 'MRMIK 4', 'MRMIK 5'],
        april: ['MRMIK 6', 'MRMIK 7', 'MRMIK 8'],
        mei: ['MRMIK 9', 'MRMIK 10', 'MRMIK 11'],
        juni: ['MRMIK 12', 'MRMIK 13', 'MRMIK 13.1']
    },
    // Image 3
    {
        pokja: 'AKP',
        januari: 'Pembahasan Anggota Tim',
        februari: ['AKP 1', 'AKP 1.1', 'AKP 1.2'],
        maret: ['AKP 1.3', 'AKP 2', 'AKP 2.1'],
        april: ['AKP 3', 'AKP 3.1', 'AKP 4', 'AKP 5'],
        mei: ['AKP 5.1', 'AKP 5.2', 'AKP 5.3', 'AKP 5.4'],
        juni: ['AKP 5.5', 'AKP 5.6', 'AKP 5.7', 'AKP 6']
    },
    {
        pokja: 'PP',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PP 1', 'PP 1.1', 'PP 1.2', 'PP 1.3'],
        maret: ['PP 2', 'PP 3', 'PP 3.1', 'PP 3.2'],
        april: ['PP 3.3', 'PP 3.4', 'PP 3.5', 'PP 3.6'],
        mei: ['PP 3.7', 'PP 3.8', 'PP 3.9', 'PP 4', 'PP 4.1'],
        juni: ['PP 4.2', 'PP 4.3', 'PP 4.4', 'PP 4.5']
    },
    {
        pokja: 'PAP',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PAP 1', 'PAP 1.1', 'PAP 1.2'],
        maret: ['PAP 2', 'PAP 2.1', 'PAP 2.2'],
        april: ['PAP 2.3', 'PAP 2.4', 'PAP 2.5'],
        mei: ['PAP 2.6', 'PAP 2.7', 'PAP 3'],
        juni: ['PAP 4', 'PAP 5']
    },
    {
        pokja: 'PAB',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PAB 1', 'PAB 2', 'PAB 3'],
        maret: ['PAB 3.1', 'PAB 3.2', 'PAB 4'],
        april: ['PAB 5', 'PAB 6', 'PAB 6.1'],
        mei: ['PAB 7', 'PAB 7.1', 'PAB 7.2'],
        juni: ['PAB 7.3', 'PAB 7.4']
    },
    {
        pokja: 'PKPO',
        januari: 'Pembahasan Anggota Tim',
        februari: ['PKPO 1', 'PKPO 2', 'PKPO 3'],
        maret: ['PKPO 3.1', 'PKPO 3.2', 'PKPO 3.3'],
        april: ['PKPO 4', 'PKPO 4.1', 'PKPO 5'],
        mei: ['PKPO 5.1', 'PKPO 6', 'PKPO 6.1'],
        juni: ['PKPO 7', 'PKPO 7.1']
    }
];
