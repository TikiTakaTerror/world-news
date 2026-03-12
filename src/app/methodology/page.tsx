import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sources & Methodology — Global Conflict Map',
    description: 'Learn about our data sources, methodology, limitations, and transparency principles.',
};

export default function MethodologyPage() {
    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <header className="border-b border-border-primary">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
                    <a href="/" className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <span className="text-sm font-bold text-text-primary">Global Conflict Map</span>
                            <span className="text-xs text-text-muted block group-hover:text-text-accent transition-colors">← Back to Map</span>
                        </div>
                    </a>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-4xl mx-auto px-6 py-12 overflow-y-auto" style={{ height: 'calc(100vh - 65px)' }}>
                <h1 className="text-3xl font-bold text-text-primary mb-2">Sources & Methodology</h1>
                <p className="text-text-secondary mb-8 text-sm">
                    Understanding how data is collected, processed, and presented on this platform.
                </p>

                {/* Disclaimer */}
                <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-5 mb-8">
                    <h2 className="text-sm font-bold text-amber-400 mb-2 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        No Absolute Truth Disclaimer
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed">
                        This platform aggregates and presents information from multiple recognized sources. We do not claim absolute truth
                        or verified accuracy for any data point. Conflict data is inherently uncertain, politically sensitive, and
                        subject to rapid change. Users should treat all information as a starting point for further research, not as
                        definitive fact.
                    </p>
                </div>

                {/* Multi-perspective rationale */}
                <Section title="Why Multiple Perspectives?">
                    <p className="text-sm text-text-secondary leading-relaxed mb-3">
                        Armed conflicts are complex events where facts are often contested, sources disagree, and reporting
                        conditions make verification difficult. Different organizations may report different casualty figures,
                        attribute events differently, or classify conflicts using different frameworks.
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                        Rather than choosing one source as &ldquo;correct,&rdquo; we present data from multiple recognized sources and clearly
                        label each with its origin, date, and certainty level. This approach lets you evaluate the information
                        based on your own assessment of source reliability and methodology.
                    </p>
                </Section>

                {/* Data Sources */}
                <Section title="Data Sources">
                    <div className="space-y-4">
                        <SourceCard
                            name="ACLED"
                            fullName="Armed Conflict Location & Event Data Project"
                            url="https://acleddata.com"
                            dataType="Conflict events, event locations, casualty estimates"
                            methodology="Trained researchers code conflict events from local, regional, national, and international media, NGO reports, and other sources. Events are geolocated and classified by type."
                            refresh="Weekly updates (when API credentials configured)"
                            limitations="Media availability in conflict zones varies. Some events may be under-counted due to reporting access. Casualty estimates are often ranges and may change with subsequent reporting."
                            certainty="RESEARCH_ESTIMATE"
                        />
                        <SourceCard
                            name="UCDP"
                            fullName="Uppsala Conflict Data Program"
                            url="https://ucdp.uu.se"
                            dataType="Conflict classification, status, involved parties"
                            methodology="Academic research program that defines and classifies armed conflicts based on a minimum threshold of 25 battle-related deaths per year. Conflicts are tracked over time with detailed coding."
                            refresh="Annual dataset with periodic updates"
                            limitations="Conservative conflict threshold may exclude some lower-intensity situations. Classification changes may lag behind ground realities."
                            certainty="RESEARCH_ESTIMATE"
                        />
                        <SourceCard
                            name="World Bank"
                            fullName="World Development Indicators"
                            url="https://data.worldbank.org"
                            dataType="Population, GDP, inflation, development indicators"
                            methodology="Compiled from officially-recognized international sources. Population figures may come from national censuses, UN estimates, or other official statistics."
                            refresh="Annual updates (public API, no key required)"
                            limitations="Data for conflict-affected countries may be delayed or based on estimates when census operations are impossible. Some indicators may have multi-year gaps."
                            certainty="Mix of OFFICIAL and RESEARCH_ESTIMATE"
                        />
                        <SourceCard
                            name="SIPRI"
                            fullName="Stockholm International Peace Research Institute"
                            url="https://www.sipri.org"
                            dataType="Military expenditure, arms transfers"
                            methodology="SIPRI uses open sources including official government reports, news media, and other publications. Figures are reported in constant USD for comparability."
                            refresh="Annual updates"
                            limitations="Some countries do not publish transparent military budgets. SIPRI figures may differ from official government reports due to different accounting methodologies."
                            certainty="RESEARCH_ESTIMATE"
                        />
                        <SourceCard
                            name="IISS"
                            fullName="International Institute for Strategic Studies"
                            url="https://www.iiss.org"
                            dataType="Military personnel, force structure, equipment"
                            methodology="Annual Military Balance publication compiled from open sources, official publications, and expert analysis."
                            refresh="Annual"
                            limitations="Personnel figures are often estimates, especially during active conflicts when mobilization changes force sizes rapidly."
                            certainty="RESEARCH_ESTIMATE"
                        />
                        <SourceCard
                            name="FAS"
                            fullName="Federation of American Scientists"
                            url="https://fas.org"
                            dataType="Nuclear weapons estimates"
                            methodology="Estimates based on analysis of open-source intelligence, official declarations, and expert assessment."
                            refresh="Updated periodically"
                            limitations="Nuclear arsenals are state secrets. All published figures are estimates based on available evidence."
                            certainty="RESEARCH_ESTIMATE to DISPUTED"
                        />
                        <SourceCard
                            name="UNHCR / IOM"
                            fullName="UN Refugee Agency / International Organization for Migration"
                            url="https://www.unhcr.org"
                            dataType="Refugee and displacement figures"
                            methodology="Compiled from field operations, government registration data, and estimation exercises."
                            refresh="Monthly situation reports"
                            limitations="In active conflicts, displacement tracking is difficult. Figures are often estimates with significant uncertainty margins."
                            certainty="RESEARCH_ESTIMATE"
                        />
                    </div>
                </Section>

                {/* News Sources */}
                <Section title="News Sources">
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                        News articles are ingested from the following recognized international news organizations.
                        Each article is labeled with its source, publication date, and article type
                        (reporting, analysis, opinion, official statement, or research dataset).
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {[
                            { name: 'Reuters', country: 'UK' },
                            { name: 'Associated Press', country: 'US' },
                            { name: 'BBC News', country: 'UK' },
                            { name: 'Al Jazeera', country: 'QA' },
                            { name: 'CNN', country: 'US' },
                            { name: 'France 24', country: 'FR' },
                            { name: 'DW', country: 'DE' },
                            { name: 'The Guardian', country: 'UK' },
                            { name: 'Sky News', country: 'UK' },
                        ].map((source) => (
                            <div key={source.name} className="bg-bg-tertiary rounded-lg px-3 py-2 flex items-center justify-between">
                                <span className="text-sm text-text-primary">{source.name}</span>
                                <span className="text-[10px] text-text-muted">{source.country}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-text-muted mt-3">
                        Sources can be added or removed via the source configuration file. News ingestion
                        is performed through RSS feeds where available.
                    </p>
                </Section>

                {/* Certainty Labels */}
                <Section title="Data Certainty Labels">
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                        Every data point on this platform is labeled with one of four certainty levels:
                    </p>
                    <div className="space-y-3">
                        <CertaintyExplainer
                            label="Official"
                            color="#22c55e"
                            description="Data comes from an official government or institutional source and is widely accepted."
                        />
                        <CertaintyExplainer
                            label="Research Estimate"
                            color="#f59e0b"
                            description="Data comes from a recognized research institution using established methodology, but may involve estimation or modeling."
                        />
                        <CertaintyExplainer
                            label="Disputed"
                            color="#ef4444"
                            description="Multiple sources provide conflicting figures, or the data is contested by involved parties."
                        />
                        <CertaintyExplainer
                            label="Unknown"
                            color="#6b7280"
                            description="No reliable source is available for this data point. Shown as 'unknown' rather than omitted."
                        />
                    </div>
                </Section>

                {/* Article Type Labels */}
                <Section title="Article Type Labels">
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                        Each news article is classified by type to help users understand the nature of the content:
                    </p>
                    <div className="space-y-3">
                        <TypeExplainer label="Reporting" color="#3b82f6" description="Factual reporting of events based on direct observation, official statements, or confirmed sources." />
                        <TypeExplainer label="Analysis" color="#8b5cf6" description="Expert analysis providing context, interpretation, or assessment beyond basic reporting." />
                        <TypeExplainer label="Opinion" color="#f59e0b" description="Explicitly opinion-based content representing the author's or publication's viewpoint." />
                        <TypeExplainer label="Official Statement" color="#10b981" description="Direct statement from a government, military, or institutional source." />
                        <TypeExplainer label="Research Dataset" color="#06b6d4" description="Published research data or dataset release from an academic or research institution." />
                    </div>
                </Section>

                {/* Conflict Resolution */}
                <Section title="Handling Source Conflicts">
                    <p className="text-sm text-text-secondary leading-relaxed mb-3">
                        When multiple sources provide conflicting data for the same metric (e.g., casualty figures,
                        military personnel counts), this platform follows these principles:
                    </p>
                    <ul className="space-y-2">
                        {[
                            'All available figures are shown with their respective sources',
                            'Each figure is labeled with its certainty level',
                            'No single source is presented as the "correct" answer',
                            'Methodology notes are included where available',
                            'The conflict between sources is made visible rather than hidden',
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
                                <span className="text-text-accent mt-1">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* Refresh Cadence */}
                <Section title="Data Refresh Cadence">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border-primary">
                                    <th className="text-left py-2 text-xs font-semibold text-text-muted uppercase">Source</th>
                                    <th className="text-left py-2 text-xs font-semibold text-text-muted uppercase">Frequency</th>
                                    <th className="text-left py-2 text-xs font-semibold text-text-muted uppercase">Notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-primary/50">
                                <tr><td className="py-2 text-text-primary">News (RSS)</td><td className="py-2 text-text-secondary">Hourly</td><td className="py-2 text-text-muted text-xs">When ingestion configured</td></tr>
                                <tr><td className="py-2 text-text-primary">ACLED</td><td className="py-2 text-text-secondary">Weekly</td><td className="py-2 text-text-muted text-xs">Requires API key</td></tr>
                                <tr><td className="py-2 text-text-primary">UCDP</td><td className="py-2 text-text-secondary">Monthly</td><td className="py-2 text-text-muted text-xs">Public API</td></tr>
                                <tr><td className="py-2 text-text-primary">World Bank</td><td className="py-2 text-text-secondary">Quarterly</td><td className="py-2 text-text-muted text-xs">Public API</td></tr>
                                <tr><td className="py-2 text-text-primary">SIPRI</td><td className="py-2 text-text-secondary">Annually</td><td className="py-2 text-text-muted text-xs">Manual import</td></tr>
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* Limitations */}
                <Section title="Known Limitations">
                    <ul className="space-y-2">
                        {[
                            'Conflict zones often have restricted media access, leading to potential under-reporting of events',
                            'Casualty figures are almost always estimates and may vary significantly between sources',
                            'Military data is often classified; available figures are research estimates unless otherwise noted',
                            'Country-level metrics may be outdated in rapidly changing conflict situations',
                            'Automated news classification may not perfectly capture article types in all cases',
                            'This platform is not a substitute for professional intelligence analysis or academic research',
                            'Coverage may be uneven across conflicts due to differences in media attention and data availability',
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
                                <span className="text-amber-500 mt-0.5 text-xs">⚠</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* Footer */}
                <div className="mt-12 pt-6 border-t border-border-primary text-center">
                    <p className="text-xs text-text-muted">
                        This methodology page is a living document and will be updated as new data sources
                        and processing methods are added to the platform.
                    </p>
                    <p className="text-xs text-text-muted mt-2">
                        Last updated: March 2025
                    </p>
                </div>
            </main>
        </div>
    );
}

// ─── Sub-components ──────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mb-8">
            <h2 className="text-xl font-bold text-text-primary mb-4">{title}</h2>
            {children}
        </section>
    );
}

function SourceCard({
    name,
    fullName,
    url,
    dataType,
    methodology,
    refresh,
    limitations,
    certainty,
}: {
    name: string;
    fullName: string;
    url: string;
    dataType: string;
    methodology: string;
    refresh: string;
    limitations: string;
    certainty: string;
}) {
    return (
        <div className="bg-bg-card border border-border-primary rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h3 className="text-sm font-bold text-text-primary">{name}</h3>
                    <p className="text-xs text-text-muted">{fullName}</p>
                </div>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-text-accent hover:text-blue-400 transition-colors"
                >
                    Visit →
                </a>
            </div>
            <div className="space-y-2 text-xs">
                <Row label="Data type" value={dataType} />
                <Row label="Methodology" value={methodology} />
                <Row label="Refresh" value={refresh} />
                <Row label="Limitations" value={limitations} />
                <Row label="Typical certainty" value={certainty} />
            </div>
        </div>
    );
}

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <span className="font-semibold text-text-secondary">{label}: </span>
            <span className="text-text-muted">{value}</span>
        </div>
    );
}

function CertaintyExplainer({ label, color, description }: { label: string; color: string; description: string }) {
    return (
        <div className="flex items-start gap-3">
            <span
                className="mt-1 flex-shrink-0 w-3 h-3 rounded-full"
                style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}40` }}
            />
            <div>
                <span className="text-sm font-medium" style={{ color }}>{label}</span>
                <p className="text-xs text-text-muted mt-0.5">{description}</p>
            </div>
        </div>
    );
}

function TypeExplainer({ label, color, description }: { label: string; color: string; description: string }) {
    return (
        <div className="flex items-start gap-3">
            <span
                className="mt-0.5 flex-shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase"
                style={{ color, backgroundColor: `${color}18` }}
            >
                {label}
            </span>
            <p className="text-xs text-text-muted flex-1">{description}</p>
        </div>
    );
}
