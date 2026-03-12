import { MapConflict, LiveUpdate } from '@/types';

// ─── Demo / Seed Data ─────────────────────────────────────────────
// Used when DEMO_MODE=true or when the database is unavailable

export const DEMO_CONFLICTS: MapConflict[] = [
    { id: 'ukraine', name: 'Russia-Ukraine War', intensity: 'HIGH', status: 'ACTIVE', latitude: 48.5, longitude: 35.0, countryCodes: ['UA', 'RU'] },
    { id: 'palestine', name: 'Israel-Palestine Conflict', intensity: 'HIGH', status: 'ACTIVE', latitude: 31.5, longitude: 34.8, countryCodes: ['IL', 'PS'] },
    { id: 'syria', name: 'Syrian Civil War', intensity: 'MEDIUM', status: 'ACTIVE', latitude: 34.8, longitude: 39.0, countryCodes: ['SY'] },
    { id: 'yemen', name: 'Yemen Civil War', intensity: 'HIGH', status: 'ACTIVE', latitude: 15.5, longitude: 44.2, countryCodes: ['YE'] },
    { id: 'sudan', name: 'Sudan Internal Conflict', intensity: 'HIGH', status: 'ACTIVE', latitude: 15.5, longitude: 32.5, countryCodes: ['SD'] },
    { id: 'ethiopia', name: 'Ethiopian Internal Conflicts', intensity: 'MEDIUM', status: 'ACTIVE', latitude: 9.0, longitude: 38.7, countryCodes: ['ET'] },
    { id: 'somalia', name: 'Somalia Conflict', intensity: 'MEDIUM', status: 'ACTIVE', latitude: 2.0, longitude: 45.3, countryCodes: ['SO'] },
    { id: 'myanmar', name: 'Myanmar Civil War', intensity: 'HIGH', status: 'ACTIVE', latitude: 19.7, longitude: 96.2, countryCodes: ['MM'] },
    { id: 'afghanistan', name: 'Afghanistan Instability', intensity: 'MEDIUM', status: 'ACTIVE', latitude: 34.5, longitude: 69.2, countryCodes: ['AF'] },
    { id: 'drc', name: 'DRC Eastern Conflict', intensity: 'HIGH', status: 'ACTIVE', latitude: -1.5, longitude: 29.0, countryCodes: ['CD'] },
    { id: 'nigeria', name: 'Nigeria Multi-Front Conflict', intensity: 'MEDIUM', status: 'ACTIVE', latitude: 11.0, longitude: 13.0, countryCodes: ['NG'] },
    { id: 'sahel', name: 'Sahel Insurgency', intensity: 'HIGH', status: 'ACTIVE', latitude: 14.5, longitude: -1.0, countryCodes: ['ML', 'BF'] },
    { id: 'iraq', name: 'Iraq Residual Conflict', intensity: 'LOW', status: 'ACTIVE', latitude: 33.3, longitude: 44.4, countryCodes: ['IQ'] },
    { id: 'colombia', name: 'Colombia Internal Conflict', intensity: 'LOW', status: 'ACTIVE', latitude: 4.0, longitude: -72.0, countryCodes: ['CO'] },
    { id: 'mozambique', name: 'Mozambique Insurgency', intensity: 'MEDIUM', status: 'ACTIVE', latitude: -12.0, longitude: 40.0, countryCodes: ['MZ'] },
];

export const DEMO_LIVE_UPDATES: LiveUpdate[] = [
    { id: '1', type: 'article', title: 'Ukraine front line update: Forces hold positions in eastern sector', source: 'Reuters', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), conflictId: 'ukraine', conflictName: 'Russia-Ukraine War' },
    { id: '2', type: 'article', title: 'Gaza humanitarian crisis deepens as aid access remains limited', source: 'BBC News', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), conflictId: 'palestine', conflictName: 'Israel-Palestine Conflict' },
    { id: '3', type: 'event', title: 'M23 advances near Goma despite ceasefire pledges', source: 'France 24', timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(), conflictId: 'drc', conflictName: 'DRC Eastern Conflict' },
    { id: '4', type: 'article', title: 'Sudan conflict displaces millions as fighting enters second year', source: 'Al Jazeera', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), conflictId: 'sudan', conflictName: 'Sudan Internal Conflict' },
    { id: '5', type: 'article', title: 'Myanmar resistance forces gain ground in multiple regions', source: 'Associated Press', timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(), conflictId: 'myanmar', conflictName: 'Myanmar Civil War' },
    { id: '6', type: 'event', title: 'Sahel crisis: Displacement reaches record levels', source: 'The Guardian', timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(), conflictId: 'sahel', conflictName: 'Sahel Insurgency' },
    { id: '7', type: 'article', title: 'Yemen peace mechanism shows limited progress', source: 'DW', timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(), conflictId: 'yemen', conflictName: 'Yemen Civil War' },
    { id: '8', type: 'article', title: 'Ethiopia: Amhara conflict threatens post-Tigray stability', source: 'Reuters', timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(), conflictId: 'ethiopia', conflictName: 'Ethiopian Internal Conflicts' },
];

// ─── Demo Conflict Details ─────────────────────────────────────────────

export const DEMO_CONFLICT_DETAILS: Record<string, {
    description: string;
    type: string;
    startDate: string;
    countries: { name: string; iso2: string; role: string }[];
    events: { title: string; date: string; location: string; source: string; certainty: string }[];
    articles: { title: string; source: string; type: string; date: string; summary: string; url: string }[];
    countryMetrics: { country: string; metrics: { name: string; value: string; unit: string; year: number; source: string; certainty: string }[] }[];
    militaryMetrics: { country: string; metrics: { name: string; value: string; unit: string; year: number; source: string; certainty: string; note?: string }[] }[];
}> = {
    ukraine: {
        description: 'Full-scale interstate conflict following Russia\'s invasion of Ukraine in February 2022. The conflict involves large-scale conventional warfare, territorial occupation, and widespread civilian impact.',
        type: 'INTERSTATE',
        startDate: '2022-02-24',
        countries: [
            { name: 'Ukraine', iso2: 'UA', role: 'primary' },
            { name: 'Russia', iso2: 'RU', role: 'primary' },
        ],
        events: [
            { title: 'Russia launches full-scale invasion of Ukraine', date: '2022-02-24', location: 'Multiple fronts, Ukraine', source: 'Multiple sources', certainty: 'OFFICIAL' },
            { title: 'Battle of Bakhmut concludes', date: '2023-05-20', location: 'Bakhmut, Donetsk Oblast', source: 'Reuters, BBC', certainty: 'OFFICIAL' },
            { title: 'Ukraine launches Kursk incursion', date: '2024-08-06', location: 'Kursk Oblast, Russia', source: 'Multiple sources', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Ukraine front line update: Forces hold positions in eastern sector', source: 'Reuters', type: 'REPORTING', date: '2025-03-10', summary: 'Ukrainian forces report holding defensive positions along the eastern front.', url: '#' },
            { title: 'Ukraine\'s energy infrastructure under sustained attack', source: 'CNN', type: 'REPORTING', date: '2025-03-10', summary: 'Russian forces continue targeting Ukraine\'s energy infrastructure.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Ukraine', metrics: [
                    { name: 'Population', value: '37,000,000', unit: 'people', year: 2024, source: 'World Bank (estimate)', certainty: 'RESEARCH_ESTIMATE' },
                    { name: 'GDP', value: '$178.7B', unit: 'USD', year: 2023, source: 'World Bank', certainty: 'OFFICIAL' },
                    { name: 'Refugees/Displaced', value: '6,500,000', unit: 'people', year: 2024, source: 'UNHCR', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
            {
                country: 'Russia', metrics: [
                    { name: 'Population', value: '144,100,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'OFFICIAL' },
                    { name: 'GDP', value: '$2,021B', unit: 'USD', year: 2023, source: 'World Bank', certainty: 'OFFICIAL' },
                ]
            },
        ],
        militaryMetrics: [
            {
                country: 'Ukraine', metrics: [
                    { name: 'Active Personnel', value: '900,000', unit: 'personnel', year: 2024, source: 'IISS Military Balance (estimate)', certainty: 'RESEARCH_ESTIMATE', note: 'Wartime mobilization makes exact figures uncertain.' },
                    { name: 'Military Expenditure', value: '$64.8B', unit: 'USD', year: 2024, source: 'SIPRI (estimate)', certainty: 'RESEARCH_ESTIMATE', note: 'Includes significant foreign military aid.' },
                ]
            },
            {
                country: 'Russia', metrics: [
                    { name: 'Active Personnel', value: '1,320,000', unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: 'RESEARCH_ESTIMATE', note: 'Official Russian figures may differ.' },
                    { name: 'Military Expenditure', value: '$109B', unit: 'USD', year: 2024, source: 'SIPRI', certainty: 'RESEARCH_ESTIMATE', note: 'Converted at market exchange rates.' },
                    { name: 'Nuclear Weapons', value: '5,580', unit: 'warheads', year: 2024, source: 'FAS / SIPRI', certainty: 'RESEARCH_ESTIMATE', note: 'Includes deployed, reserve, and retired warheads.' },
                ]
            },
        ],
    },
    palestine: {
        description: 'Protracted conflict involving Israeli military operations in Palestinian territories, significant escalation since October 2023 with the Gaza war.',
        type: 'MIXED',
        startDate: '1948-05-15',
        countries: [
            { name: 'Israel', iso2: 'IL', role: 'primary' },
            { name: 'Palestine', iso2: 'PS', role: 'primary' },
        ],
        events: [
            { title: 'Hamas launches October 7 attack', date: '2023-10-07', location: 'Southern Israel', source: 'Multiple sources', certainty: 'OFFICIAL' },
            { title: 'Israeli ground operation begins in Gaza', date: '2023-10-27', location: 'Gaza Strip', source: 'AP, Reuters', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Gaza humanitarian crisis deepens as aid access remains limited', source: 'BBC News', type: 'REPORTING', date: '2025-03-11', summary: 'International organizations warn of worsening humanitarian conditions in Gaza.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Israel', metrics: [
                    { name: 'Population', value: '9,800,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'OFFICIAL' },
                    { name: 'GDP', value: '$525B', unit: 'USD', year: 2023, source: 'World Bank', certainty: 'OFFICIAL' },
                ]
            },
            {
                country: 'Palestine', metrics: [
                    { name: 'Population', value: '5,400,000', unit: 'people', year: 2024, source: 'World Bank (estimate)', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [
            {
                country: 'Israel', metrics: [
                    { name: 'Active Personnel', value: '170,000', unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: 'RESEARCH_ESTIMATE' },
                    { name: 'Reserve Personnel', value: '465,000', unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: 'RESEARCH_ESTIMATE' },
                    { name: 'Nuclear Weapons', value: '~90', unit: 'warheads (estimated)', year: 2024, source: 'FAS / SIPRI', certainty: 'DISPUTED', note: 'Israel maintains nuclear ambiguity and neither confirms nor denies possession.' },
                ]
            },
        ],
    },
    sudan: {
        description: 'Armed conflict between the Sudanese Armed Forces (SAF) and the paramilitary Rapid Support Forces (RSF), erupting in April 2023.',
        type: 'INTRASTATE',
        startDate: '2023-04-15',
        countries: [{ name: 'Sudan', iso2: 'SD', role: 'primary' }],
        events: [
            { title: 'Fighting erupts between SAF and RSF in Khartoum', date: '2023-04-15', location: 'Khartoum, Sudan', source: 'Reuters', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Sudan conflict displaces millions as fighting enters second year', source: 'Al Jazeera', type: 'REPORTING', date: '2025-03-09', summary: 'The conflict has displaced over 10 million people according to UN estimates.', url: '#' },
            { title: 'Opinion: The international community\'s failure in Sudan', source: 'Al Jazeera', type: 'OPINION', date: '2025-03-10', summary: 'Analysis of international response to the Sudan crisis.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Sudan', metrics: [
                    { name: 'Population', value: '48,100,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                    { name: 'Refugees/Displaced', value: '10,700,000', unit: 'people', year: 2024, source: 'UNHCR / IOM', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    myanmar: {
        description: 'Widespread armed resistance following the February 2021 military coup, involving multiple ethnic armed organizations and People\'s Defence Forces.',
        type: 'INTRASTATE',
        startDate: '2021-02-01',
        countries: [{ name: 'Myanmar', iso2: 'MM', role: 'primary' }],
        events: [
            { title: 'Military coup ousts elected government', date: '2021-02-01', location: 'Naypyidaw, Myanmar', source: 'BBC, AP', certainty: 'OFFICIAL' },
            { title: 'Operation 1027: Alliance captures strategic towns', date: '2023-10-27', location: 'Northern Shan State', source: 'Reuters', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Myanmar resistance forces gain ground in multiple regions', source: 'Associated Press', type: 'ANALYSIS', date: '2025-03-08', summary: 'Resistance forces have captured significant territory from the military junta.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Myanmar', metrics: [
                    { name: 'Population', value: '54,200,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    drc: {
        description: 'Ongoing violence in eastern DRC involving M23 rebels, ADF, and numerous armed groups competing for territory and resources.',
        type: 'INTRASTATE',
        startDate: '1998-08-02',
        countries: [{ name: 'Democratic Republic of the Congo', iso2: 'CD', role: 'primary' }],
        events: [
            { title: 'M23 captures Goma', date: '2025-01-27', location: 'Goma, North Kivu', source: 'Multiple sources', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'DRC: M23 rebels advance despite ceasefire calls', source: 'France 24', type: 'REPORTING', date: '2025-03-10', summary: 'M23 forces continue advancing despite ceasefire calls.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'DRC', metrics: [
                    { name: 'Population', value: '102,300,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    sahel: {
        description: 'Jihadist insurgency and intercommunal violence across Mali, Burkina Faso, and Niger, linked to JNIM and ISGS groups.',
        type: 'MIXED',
        startDate: '2012-01-17',
        countries: [
            { name: 'Mali', iso2: 'ML', role: 'primary' },
            { name: 'Burkina Faso', iso2: 'BF', role: 'primary' },
        ],
        events: [
            { title: 'Mali military government orders French forces to withdraw', date: '2022-02-17', location: 'Bamako, Mali', source: 'France 24', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Sahel crisis: Displacement reaches record levels amid militant violence', source: 'The Guardian', type: 'REPORTING', date: '2025-03-07', summary: 'Violence across the Sahel has displaced record numbers of people.', url: '#' },
        ],
        countryMetrics: [],
        militaryMetrics: [],
    },
    yemen: {
        description: 'Civil war between the internationally recognized government and Houthi forces, with regional powers involved.',
        type: 'INTRASTATE',
        startDate: '2014-09-21',
        countries: [
            { name: 'Yemen', iso2: 'YE', role: 'primary' },
            { name: 'Saudi Arabia', iso2: 'SA', role: 'involved' },
            { name: 'Iran', iso2: 'IR', role: 'involved' },
        ],
        events: [
            { title: 'Houthis begin Red Sea shipping attacks', date: '2023-11-19', location: 'Red Sea', source: 'Reuters, BBC', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Yemen peace talks: Fragile progress amid ongoing Houthi strikes', source: 'DW', type: 'ANALYSIS', date: '2025-03-11', summary: 'Peace negotiations show limited progress.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Yemen', metrics: [
                    { name: 'Population', value: '34,400,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [
            {
                country: 'Saudi Arabia', metrics: [
                    { name: 'Military Expenditure', value: '$75.8B', unit: 'USD', year: 2023, source: 'SIPRI', certainty: 'OFFICIAL' },
                ]
            },
        ],
    },
    syria: {
        description: 'Multi-sided civil war involving the Syrian government, various opposition groups, Kurdish forces, and international actors.',
        type: 'INTRASTATE',
        startDate: '2011-03-15',
        countries: [{ name: 'Syria', iso2: 'SY', role: 'primary' }, { name: 'Turkey', iso2: 'TR', role: 'involved' }],
        events: [],
        articles: [],
        countryMetrics: [],
        militaryMetrics: [],
    },
    ethiopia: {
        description: 'Multiple overlapping conflicts including post-Tigray war instability, Amhara insurgency, and Oromia conflict.',
        type: 'INTRASTATE',
        startDate: '2020-11-04',
        countries: [{ name: 'Ethiopia', iso2: 'ET', role: 'primary' }],
        events: [
            { title: 'Pretoria peace agreement signed for Tigray', date: '2022-11-02', location: 'Pretoria, South Africa', source: 'AP', certainty: 'OFFICIAL' },
        ],
        articles: [
            { title: 'Ethiopia: Amhara conflict threatens post-Tigray stability', source: 'Reuters', type: 'ANALYSIS', date: '2025-03-09', summary: 'Fighting in the Amhara region poses risks to stability.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Ethiopia', metrics: [
                    { name: 'Population', value: '126,500,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'OFFICIAL' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    somalia: {
        description: 'Ongoing conflict involving Al-Shabaab insurgency, clan-based violence, and government stabilization efforts.',
        type: 'INTRASTATE',
        startDate: '2006-01-01',
        countries: [{ name: 'Somalia', iso2: 'SO', role: 'primary' }],
        events: [],
        articles: [
            { title: 'Somalia: Al-Shabaab continues attacks despite military offensives', source: 'BBC News', type: 'REPORTING', date: '2025-03-08', summary: 'Al-Shabaab maintains ability to conduct attacks.', url: '#' },
        ],
        countryMetrics: [
            {
                country: 'Somalia', metrics: [
                    { name: 'Population', value: '18,100,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    afghanistan: {
        description: 'Post-Taliban takeover instability including ISIS-K attacks, resistance movements, and humanitarian crisis.',
        type: 'INTRASTATE',
        startDate: '2021-08-15',
        countries: [{ name: 'Afghanistan', iso2: 'AF', role: 'primary' }],
        events: [],
        articles: [],
        countryMetrics: [
            {
                country: 'Afghanistan', metrics: [
                    { name: 'Population', value: '42,200,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'RESEARCH_ESTIMATE' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    nigeria: {
        description: 'Multiple overlapping conflicts including Boko Haram/ISWAP insurgency in the northeast, banditry in the northwest, and separatist tensions.',
        type: 'MIXED',
        startDate: '2009-07-26',
        countries: [{ name: 'Nigeria', iso2: 'NG', role: 'primary' }],
        events: [],
        articles: [],
        countryMetrics: [
            {
                country: 'Nigeria', metrics: [
                    { name: 'Population', value: '223,800,000', unit: 'people', year: 2024, source: 'World Bank', certainty: 'OFFICIAL' },
                    { name: 'GDP', value: '$363B', unit: 'USD', year: 2023, source: 'World Bank', certainty: 'OFFICIAL' },
                ]
            },
        ],
        militaryMetrics: [],
    },
    iraq: {
        description: 'Low-level ISIS remnant attacks and ongoing political instability following the territorial defeat of the Islamic State.',
        type: 'INTRASTATE',
        startDate: '2017-12-09',
        countries: [{ name: 'Iraq', iso2: 'IQ', role: 'primary' }],
        events: [],
        articles: [],
        countryMetrics: [],
        militaryMetrics: [],
    },
    colombia: {
        description: 'Residual conflict involving ELN, FARC dissidents, and other armed groups despite the 2016 peace agreement.',
        type: 'INTRASTATE',
        startDate: '1964-05-27',
        countries: [{ name: 'Colombia', iso2: 'CO', role: 'primary' }],
        events: [],
        articles: [],
        countryMetrics: [],
        militaryMetrics: [],
    },
    mozambique: {
        description: 'Islamist insurgency in Cabo Delgado province linked to ISIS-affiliated groups, causing displacement and humanitarian crisis.',
        type: 'INTRASTATE',
        startDate: '2017-10-05',
        countries: [{ name: 'Mozambique', iso2: 'MZ', role: 'primary' }],
        events: [],
        articles: [
            { title: 'Mozambique insurgency: Displaced populations face mounting challenges', source: 'Sky News', type: 'REPORTING', date: '2025-03-07', summary: 'Populations displaced by the insurgency face increasing difficulties.', url: '#' },
        ],
        countryMetrics: [],
        militaryMetrics: [],
    },
};
