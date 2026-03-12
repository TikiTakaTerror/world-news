import { PrismaClient, ConflictIntensity, ConflictStatus, ConflictType, ArticleType, CertaintyLabel } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌍 Seeding Global Conflict Map database...\n');

    // ─── Countries ──────────────────────────────────────────────────────
    const countriesData = [
        { name: 'Ukraine', iso2: 'UA', iso3: 'UKR', region: 'Europe', subRegion: 'Eastern Europe', latitude: 48.3794, longitude: 31.1656 },
        { name: 'Russia', iso2: 'RU', iso3: 'RUS', region: 'Europe', subRegion: 'Eastern Europe', latitude: 61.524, longitude: 105.3188 },
        { name: 'Israel', iso2: 'IL', iso3: 'ISR', region: 'Middle East', subRegion: 'Western Asia', latitude: 31.0461, longitude: 34.8516 },
        { name: 'Palestine', iso2: 'PS', iso3: 'PSE', region: 'Middle East', subRegion: 'Western Asia', latitude: 31.9522, longitude: 35.2332 },
        { name: 'Syria', iso2: 'SY', iso3: 'SYR', region: 'Middle East', subRegion: 'Western Asia', latitude: 34.8021, longitude: 38.9968 },
        { name: 'Yemen', iso2: 'YE', iso3: 'YEM', region: 'Middle East', subRegion: 'Western Asia', latitude: 15.5527, longitude: 48.5164 },
        { name: 'Ethiopia', iso2: 'ET', iso3: 'ETH', region: 'Africa', subRegion: 'Eastern Africa', latitude: 9.145, longitude: 40.4897 },
        { name: 'Sudan', iso2: 'SD', iso3: 'SDN', region: 'Africa', subRegion: 'Northern Africa', latitude: 12.8628, longitude: 30.2176 },
        { name: 'Somalia', iso2: 'SO', iso3: 'SOM', region: 'Africa', subRegion: 'Eastern Africa', latitude: 5.1521, longitude: 46.1996 },
        { name: 'Myanmar', iso2: 'MM', iso3: 'MMR', region: 'Asia', subRegion: 'South-Eastern Asia', latitude: 21.9162, longitude: 95.956 },
        { name: 'Afghanistan', iso2: 'AF', iso3: 'AFG', region: 'Asia', subRegion: 'Southern Asia', latitude: 33.9391, longitude: 67.71 },
        { name: 'Democratic Republic of the Congo', iso2: 'CD', iso3: 'COD', region: 'Africa', subRegion: 'Middle Africa', latitude: -4.0383, longitude: 21.7587 },
        { name: 'Nigeria', iso2: 'NG', iso3: 'NGA', region: 'Africa', subRegion: 'Western Africa', latitude: 9.082, longitude: 8.6753 },
        { name: 'Iraq', iso2: 'IQ', iso3: 'IRQ', region: 'Middle East', subRegion: 'Western Asia', latitude: 33.2232, longitude: 43.6793 },
        { name: 'Mali', iso2: 'ML', iso3: 'MLI', region: 'Africa', subRegion: 'Western Africa', latitude: 17.5707, longitude: -3.9962 },
        { name: 'Burkina Faso', iso2: 'BF', iso3: 'BFA', region: 'Africa', subRegion: 'Western Africa', latitude: 12.2383, longitude: -1.5616 },
        { name: 'Lebanon', iso2: 'LB', iso3: 'LBN', region: 'Middle East', subRegion: 'Western Asia', latitude: 33.8547, longitude: 35.8623 },
        { name: 'Colombia', iso2: 'CO', iso3: 'COL', region: 'Americas', subRegion: 'South America', latitude: 4.5709, longitude: -74.2973 },
        { name: 'Libya', iso2: 'LY', iso3: 'LBY', region: 'Africa', subRegion: 'Northern Africa', latitude: 26.3351, longitude: 17.2283 },
        { name: 'Mozambique', iso2: 'MZ', iso3: 'MOZ', region: 'Africa', subRegion: 'Eastern Africa', latitude: -18.6657, longitude: 35.5296 },
        { name: 'Saudi Arabia', iso2: 'SA', iso3: 'SAU', region: 'Middle East', subRegion: 'Western Asia', latitude: 23.8859, longitude: 45.0792 },
        { name: 'Iran', iso2: 'IR', iso3: 'IRN', region: 'Middle East', subRegion: 'Southern Asia', latitude: 32.4279, longitude: 53.688 },
        { name: 'United States', iso2: 'US', iso3: 'USA', region: 'Americas', subRegion: 'Northern America', latitude: 37.0902, longitude: -95.7129 },
        { name: 'Turkey', iso2: 'TR', iso3: 'TUR', region: 'Middle East', subRegion: 'Western Asia', latitude: 38.9637, longitude: 35.2433 },
        { name: 'Cameroon', iso2: 'CM', iso3: 'CMR', region: 'Africa', subRegion: 'Middle Africa', latitude: 7.3697, longitude: 12.3547 },
    ];

    const countries: Record<string, string> = {};
    for (const c of countriesData) {
        const country = await prisma.country.upsert({
            where: { iso2: c.iso2 },
            update: {},
            create: c,
        });
        countries[c.iso2] = country.id;
    }
    console.log(`✅ Created ${Object.keys(countries).length} countries`);

    // ─── Conflicts ──────────────────────────────────────────────────────
    const conflictsData = [
        {
            name: 'Russia-Ukraine War',
            description: 'Full-scale interstate conflict following Russia\'s invasion of Ukraine in February 2022. The conflict involves large-scale conventional warfare, territorial occupation, and widespread civilian impact.',
            type: ConflictType.INTERSTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('2022-02-24'),
            latitude: 48.5, longitude: 35.0,
            countries: [{ iso2: 'UA', role: 'primary' }, { iso2: 'RU', role: 'primary' }],
        },
        {
            name: 'Israel-Palestine Conflict',
            description: 'Protracted conflict involving Israeli military operations in Palestinian territories, significant escalation since October 2023 with the Gaza war.',
            type: ConflictType.MIXED,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('1948-05-15'),
            latitude: 31.5, longitude: 34.8,
            countries: [{ iso2: 'IL', role: 'primary' }, { iso2: 'PS', role: 'primary' }],
        },
        {
            name: 'Syrian Civil War',
            description: 'Multi-sided civil war involving the Syrian government, various opposition groups, Kurdish forces, and international actors.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2011-03-15'),
            latitude: 34.8, longitude: 39.0,
            countries: [{ iso2: 'SY', role: 'primary' }, { iso2: 'TR', role: 'involved' }, { iso2: 'IR', role: 'involved' }, { iso2: 'RU', role: 'involved' }],
        },
        {
            name: 'Yemen Civil War',
            description: 'Civil war between the internationally recognized government and Houthi forces, with regional powers involved.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('2014-09-21'),
            latitude: 15.5, longitude: 44.2,
            countries: [{ iso2: 'YE', role: 'primary' }, { iso2: 'SA', role: 'involved' }, { iso2: 'IR', role: 'involved' }],
        },
        {
            name: 'Sudan Internal Conflict',
            description: 'Armed conflict between the Sudanese Armed Forces (SAF) and the paramilitary Rapid Support Forces (RSF), erupting in April 2023.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('2023-04-15'),
            latitude: 15.5, longitude: 32.5,
            countries: [{ iso2: 'SD', role: 'primary' }],
        },
        {
            name: 'Ethiopian Internal Conflicts',
            description: 'Multiple overlapping conflicts including post-Tigray war instability, Amhara insurgency, and Oromia conflict.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2020-11-04'),
            latitude: 9.0, longitude: 38.7,
            countries: [{ iso2: 'ET', role: 'primary' }],
        },
        {
            name: 'Somalia Conflict',
            description: 'Ongoing conflict involving Al-Shabaab insurgency, clan-based violence, and government stabilization efforts.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2006-01-01'),
            latitude: 2.0, longitude: 45.3,
            countries: [{ iso2: 'SO', role: 'primary' }],
        },
        {
            name: 'Myanmar Civil War',
            description: 'Widespread armed resistance following the February 2021 military coup, involving multiple ethnic armed organizations and People\'s Defence Forces.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('2021-02-01'),
            latitude: 19.7, longitude: 96.2,
            countries: [{ iso2: 'MM', role: 'primary' }],
        },
        {
            name: 'Afghanistan Instability',
            description: 'Post-Taliban takeover instability including ISIS-K attacks, resistance movements, and humanitarian crisis.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2021-08-15'),
            latitude: 34.5, longitude: 69.2,
            countries: [{ iso2: 'AF', role: 'primary' }],
        },
        {
            name: 'DRC Eastern Conflict',
            description: 'Ongoing violence in eastern DRC involving M23 rebels, ADF, and numerous armed groups competing for territory and resources.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('1998-08-02'),
            latitude: -1.5, longitude: 29.0,
            countries: [{ iso2: 'CD', role: 'primary' }],
        },
        {
            name: 'Nigeria Multi-Front Conflict',
            description: 'Multiple overlapping conflicts including Boko Haram/ISWAP insurgency in the northeast, banditry in the northwest, and separatist tensions.',
            type: ConflictType.MIXED,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2009-07-26'),
            latitude: 11.0, longitude: 13.0,
            countries: [{ iso2: 'NG', role: 'primary' }, { iso2: 'CM', role: 'affected' }],
        },
        {
            name: 'Sahel Insurgency',
            description: 'Jihadist insurgency and intercommunal violence across Mali, Burkina Faso, and Niger, linked to JNIM and ISGS groups.',
            type: ConflictType.MIXED,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.HIGH,
            startDate: new Date('2012-01-17'),
            latitude: 14.5, longitude: -1.0,
            countries: [{ iso2: 'ML', role: 'primary' }, { iso2: 'BF', role: 'primary' }],
        },
        {
            name: 'Iraq Residual Conflict',
            description: 'Low-level ISIS remnant attacks and ongoing political instability following the territorial defeat of the Islamic State.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.LOW,
            startDate: new Date('2017-12-09'),
            latitude: 33.3, longitude: 44.4,
            countries: [{ iso2: 'IQ', role: 'primary' }],
        },
        {
            name: 'Colombia Internal Conflict',
            description: 'Residual conflict involving ELN, FARC dissidents, and other armed groups despite the 2016 peace agreement.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.LOW,
            startDate: new Date('1964-05-27'),
            latitude: 4.0, longitude: -72.0,
            countries: [{ iso2: 'CO', role: 'primary' }],
        },
        {
            name: 'Mozambique Insurgency',
            description: 'Islamist insurgency in Cabo Delgado province linked to ISIS-affiliated groups, causing displacement and humanitarian crisis.',
            type: ConflictType.INTRASTATE,
            status: ConflictStatus.ACTIVE,
            intensity: ConflictIntensity.MEDIUM,
            startDate: new Date('2017-10-05'),
            latitude: -12.0, longitude: 40.0,
            countries: [{ iso2: 'MZ', role: 'primary' }],
        },
    ];

    const conflicts: Record<string, string> = {};
    for (const c of conflictsData) {
        const { countries: countryLinks, ...conflictData } = c;
        const conflict = await prisma.conflict.create({ data: conflictData });
        conflicts[c.name] = conflict.id;

        for (const link of countryLinks) {
            if (countries[link.iso2]) {
                await prisma.conflictCountryLink.create({
                    data: {
                        conflictId: conflict.id,
                        countryId: countries[link.iso2],
                        role: link.role,
                    },
                });
            }
        }
    }
    console.log(`✅ Created ${Object.keys(conflicts).length} conflicts with country links`);

    // ─── News Sources ────────────────────────────────────────────────────
    const sourcesData = [
        { name: 'Reuters', slug: 'reuters', country: 'UK', url: 'https://www.reuters.com', rssUrl: 'https://www.rss.reuters.com/news/world' },
        { name: 'Associated Press', slug: 'ap', country: 'US', url: 'https://apnews.com' },
        { name: 'BBC News', slug: 'bbc', country: 'UK', url: 'https://www.bbc.com/news', rssUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
        { name: 'Al Jazeera', slug: 'aljazeera', country: 'QA', url: 'https://www.aljazeera.com', rssUrl: 'https://www.aljazeera.com/xml/rss/all.xml' },
        { name: 'CNN', slug: 'cnn', country: 'US', url: 'https://www.cnn.com', rssUrl: 'http://rss.cnn.com/rss/edition_world.rss' },
        { name: 'France 24', slug: 'france24', country: 'FR', url: 'https://www.france24.com', rssUrl: 'https://www.france24.com/en/rss' },
        { name: 'DW', slug: 'dw', country: 'DE', url: 'https://www.dw.com', rssUrl: 'https://rss.dw.com/rdf/rss-en-all' },
        { name: 'The Guardian', slug: 'guardian', country: 'UK', url: 'https://www.theguardian.com', rssUrl: 'https://www.theguardian.com/world/rss' },
        { name: 'Sky News', slug: 'skynews', country: 'UK', url: 'https://news.sky.com', rssUrl: 'https://feeds.skynews.com/feeds/rss/world.xml' },
    ];

    const sources: Record<string, string> = {};
    for (const s of sourcesData) {
        const src = await prisma.newsSource.upsert({
            where: { slug: s.slug },
            update: {},
            create: s,
        });
        sources[s.slug] = src.id;
    }
    console.log(`✅ Created ${Object.keys(sources).length} news sources`);

    // ─── Sample News Articles ────────────────────────────────────────────
    const articlesData = [
        { sourceSlug: 'reuters', title: 'Ukraine front line update: Forces hold positions in eastern sector', summary: 'Ukrainian forces report holding defensive positions along the eastern front as Russian forces continue offensive operations in multiple sectors.', url: 'https://www.reuters.com/world/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-10T14:30:00Z'), conflictName: 'Russia-Ukraine War' },
        { sourceSlug: 'bbc', title: 'Gaza humanitarian crisis deepens as aid access remains limited', summary: 'International organizations warn of worsening humanitarian conditions in Gaza as access for aid deliveries faces continued restrictions.', url: 'https://www.bbc.com/news/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-11T09:15:00Z'), conflictName: 'Israel-Palestine Conflict' },
        { sourceSlug: 'aljazeera', title: 'Sudan conflict displaces millions as fighting enters second year', summary: 'The conflict between SAF and RSF has displaced over 10 million people according to UN estimates.', url: 'https://www.aljazeera.com/news/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-09T11:00:00Z'), conflictName: 'Sudan Internal Conflict' },
        { sourceSlug: 'ap', title: 'Analysis: Myanmar resistance forces gain ground in multiple regions', summary: 'Resistance forces have captured significant territory from the military junta across several states.', url: 'https://apnews.com/sample-1', articleType: ArticleType.ANALYSIS, publishedAt: new Date('2025-03-08T16:45:00Z'), conflictName: 'Myanmar Civil War' },
        { sourceSlug: 'france24', title: 'DRC: M23 rebels advance despite ceasefire calls', summary: 'M23 forces continue advancing in eastern DRC despite repeated international calls for a ceasefire.', url: 'https://www.france24.com/en/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-10T08:20:00Z'), conflictName: 'DRC Eastern Conflict' },
        { sourceSlug: 'guardian', title: 'Sahel crisis: Displacement reaches record levels amid militant violence', summary: 'Violence across the Sahel region has displaced record numbers of people as jihadist groups expand their reach.', url: 'https://www.theguardian.com/world/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-07T13:00:00Z'), conflictName: 'Sahel Insurgency' },
        { sourceSlug: 'dw', title: 'Yemen peace talks: Fragile progress amid ongoing Houthi strikes', summary: 'Peace negotiations show limited progress while Houthi forces continue operations in the Red Sea.', url: 'https://www.dw.com/en/sample-1', articleType: ArticleType.ANALYSIS, publishedAt: new Date('2025-03-11T07:30:00Z'), conflictName: 'Yemen Civil War' },
        { sourceSlug: 'cnn', title: 'Ukraine\'s energy infrastructure under sustained attack', summary: 'Russian forces continue targeting Ukraine\'s energy infrastructure as winter persists.', url: 'https://www.cnn.com/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-10T18:00:00Z'), conflictName: 'Russia-Ukraine War' },
        { sourceSlug: 'reuters', title: 'Ethiopia: Amhara conflict threatens post-Tigray stability', summary: 'Fighting in the Amhara region poses risks to Ethiopia\'s fragile stability following the Tigray war ceasefire.', url: 'https://www.reuters.com/world/sample-2', articleType: ArticleType.ANALYSIS, publishedAt: new Date('2025-03-09T10:00:00Z'), conflictName: 'Ethiopian Internal Conflicts' },
        { sourceSlug: 'bbc', title: 'Somalia: Al-Shabaab continues attacks despite military offensives', summary: 'Al-Shabaab militants maintain ability to conduct attacks despite major government and African Union military operations.', url: 'https://www.bbc.com/news/sample-2', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-08T14:00:00Z'), conflictName: 'Somalia Conflict' },
        { sourceSlug: 'skynews', title: 'Mozambique insurgency: Displaced populations face mounting challenges', summary: 'Populations displaced by the insurgency in Cabo Delgado face increasing difficulties accessing basic services.', url: 'https://news.sky.com/sample-1', articleType: ArticleType.REPORTING, publishedAt: new Date('2025-03-07T09:00:00Z'), conflictName: 'Mozambique Insurgency' },
        { sourceSlug: 'aljazeera', title: 'Opinion: The international community\'s failure in Sudan', summary: 'Analysis of international response to the Sudan crisis and calls for more decisive action.', url: 'https://www.aljazeera.com/opinions/sample-1', articleType: ArticleType.OPINION, publishedAt: new Date('2025-03-10T12:00:00Z'), conflictName: 'Sudan Internal Conflict' },
    ];

    for (const a of articlesData) {
        const { sourceSlug, conflictName, ...articleData } = a;
        const article = await prisma.newsArticle.create({
            data: {
                ...articleData,
                sourceId: sources[sourceSlug],
                sourceCountry: sourcesData.find(s => s.slug === sourceSlug)?.country,
            },
        });
        if (conflicts[conflictName]) {
            await prisma.articleConflictLink.create({
                data: {
                    articleId: article.id,
                    conflictId: conflicts[conflictName],
                    relevance: 0.9,
                },
            });
        }
    }
    console.log(`✅ Created ${articlesData.length} sample articles with conflict links`);

    // ─── Conflict Events ─────────────────────────────────────────────────
    const eventsData = [
        { conflictName: 'Russia-Ukraine War', title: 'Russia launches full-scale invasion of Ukraine', eventDate: new Date('2022-02-24'), location: 'Multiple fronts, Ukraine', source: 'Multiple sources', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Russia-Ukraine War', title: 'Battle of Bakhmut concludes', eventDate: new Date('2023-05-20'), location: 'Bakhmut, Donetsk Oblast', source: 'Reuters, BBC', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Russia-Ukraine War', title: 'Ukraine launches Kursk incursion', eventDate: new Date('2024-08-06'), location: 'Kursk Oblast, Russia', source: 'Multiple sources', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Israel-Palestine Conflict', title: 'Hamas launches October 7 attack', eventDate: new Date('2023-10-07'), location: 'Southern Israel', source: 'Multiple sources', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Israel-Palestine Conflict', title: 'Israeli ground operation begins in Gaza', eventDate: new Date('2023-10-27'), location: 'Gaza Strip', source: 'AP, Reuters', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Sudan Internal Conflict', title: 'Fighting erupts between SAF and RSF in Khartoum', eventDate: new Date('2023-04-15'), location: 'Khartoum, Sudan', source: 'Reuters', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Myanmar Civil War', title: 'Military coup ousts elected government', eventDate: new Date('2021-02-01'), location: 'Naypyidaw, Myanmar', source: 'BBC, AP', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Myanmar Civil War', title: 'Operation 1027: Alliance captures strategic towns', eventDate: new Date('2023-10-27'), location: 'Northern Shan State', source: 'Reuters', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'DRC Eastern Conflict', title: 'M23 captures Goma', eventDate: new Date('2025-01-27'), location: 'Goma, North Kivu', source: 'Multiple sources', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Sahel Insurgency', title: 'Mali military government orders French forces to withdraw', eventDate: new Date('2022-02-17'), location: 'Bamako, Mali', source: 'France 24', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Yemen Civil War', title: 'Houthis begin Red Sea shipping attacks', eventDate: new Date('2023-11-19'), location: 'Red Sea', source: 'Reuters, BBC', certainty: CertaintyLabel.OFFICIAL },
        { conflictName: 'Ethiopian Internal Conflicts', title: 'Pretoria peace agreement signed for Tigray', eventDate: new Date('2022-11-02'), location: 'Pretoria, South Africa', source: 'AP', certainty: CertaintyLabel.OFFICIAL },
    ];

    for (const e of eventsData) {
        const { conflictName, ...eventData } = e;
        if (conflicts[conflictName]) {
            await prisma.conflictEvent.create({
                data: { ...eventData, conflictId: conflicts[conflictName] },
            });
        }
    }
    console.log(`✅ Created ${eventsData.length} conflict events`);

    // ─── Country Metrics ──────────────────────────────────────────────────
    const metricsData = [
        { iso2: 'UA', metricName: 'population', value: 37000000, unit: 'people', year: 2024, source: 'World Bank (estimate)', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'UA', metricName: 'gdp', value: 178700000000, unit: 'USD', year: 2023, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'UA', metricName: 'refugees_displaced', value: 6500000, unit: 'people', year: 2024, source: 'UNHCR', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'RU', metricName: 'population', value: 144100000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'RU', metricName: 'gdp', value: 2021000000000, unit: 'USD', year: 2023, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'IL', metricName: 'population', value: 9800000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'IL', metricName: 'gdp', value: 525000000000, unit: 'USD', year: 2023, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'PS', metricName: 'population', value: 5400000, unit: 'people', year: 2024, source: 'World Bank (estimate)', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'SD', metricName: 'population', value: 48100000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'SD', metricName: 'refugees_displaced', value: 10700000, unit: 'people', year: 2024, source: 'UNHCR / IOM', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'MM', metricName: 'population', value: 54200000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'ET', metricName: 'population', value: 126500000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'YE', metricName: 'population', value: 34400000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'CD', metricName: 'population', value: 102300000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'SO', metricName: 'population', value: 18100000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'AF', metricName: 'population', value: 42200000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'NG', metricName: 'population', value: 223800000, unit: 'people', year: 2024, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'NG', metricName: 'gdp', value: 363000000000, unit: 'USD', year: 2023, source: 'World Bank', certainty: CertaintyLabel.OFFICIAL },
    ];

    for (const m of metricsData) {
        const { iso2, ...metricData } = m;
        if (countries[iso2]) {
            await prisma.countryMetric.create({
                data: { ...metricData, countryId: countries[iso2] },
            });
        }
    }
    console.log(`✅ Created ${metricsData.length} country metrics`);

    // ─── Military Metrics ──────────────────────────────────────────────────
    const militaryData = [
        { iso2: 'UA', metricName: 'active_personnel', value: 900000, unit: 'personnel', year: 2024, source: 'IISS Military Balance (estimate)', certainty: CertaintyLabel.RESEARCH_ESTIMATE, methodologyNote: 'Wartime mobilization makes exact figures uncertain. Figure includes mobilized reserves.' },
        { iso2: 'UA', metricName: 'military_expenditure', value: 64800000000, unit: 'USD', year: 2024, source: 'SIPRI (estimate)', certainty: CertaintyLabel.RESEARCH_ESTIMATE, methodologyNote: 'Includes significant foreign military aid. Exact domestic expenditure difficult to separate.' },
        { iso2: 'RU', metricName: 'active_personnel', value: 1320000, unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: CertaintyLabel.RESEARCH_ESTIMATE, methodologyNote: 'Official Russian figures may differ. Includes contract and conscript soldiers.' },
        { iso2: 'RU', metricName: 'military_expenditure', value: 109000000000, unit: 'USD', year: 2024, source: 'SIPRI', certainty: CertaintyLabel.RESEARCH_ESTIMATE, methodologyNote: 'Converted at market exchange rates. PPP-adjusted figure would be significantly higher.' },
        { iso2: 'RU', metricName: 'nuclear_weapons', value: 5580, unit: 'warheads', year: 2024, source: 'FAS / SIPRI', certainty: CertaintyLabel.RESEARCH_ESTIMATE, methodologyNote: 'Includes deployed, reserve, and retired warheads awaiting dismantlement.' },
        { iso2: 'IL', metricName: 'active_personnel', value: 170000, unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'IL', metricName: 'reserve_personnel', value: 465000, unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
        { iso2: 'IL', metricName: 'nuclear_weapons', value: 90, unit: 'warheads (estimated)', year: 2024, source: 'FAS / SIPRI', certainty: CertaintyLabel.DISPUTED, methodologyNote: 'Israel maintains a policy of nuclear ambiguity and neither confirms nor denies possession.' },
        { iso2: 'SA', metricName: 'military_expenditure', value: 75800000000, unit: 'USD', year: 2023, source: 'SIPRI', certainty: CertaintyLabel.OFFICIAL },
        { iso2: 'IR', metricName: 'active_personnel', value: 610000, unit: 'personnel', year: 2024, source: 'IISS Military Balance', certainty: CertaintyLabel.RESEARCH_ESTIMATE },
    ];

    for (const m of militaryData) {
        const { iso2, ...data } = m;
        if (countries[iso2]) {
            await prisma.militaryMetric.create({
                data: { ...data, countryId: countries[iso2] },
            });
        }
    }
    console.log(`✅ Created ${militaryData.length} military metrics`);

    console.log('\n🎉 Seed complete! The database is ready for demo mode.');
}

main()
    .catch((e) => {
        console.error('Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
