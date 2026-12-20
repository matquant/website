import { useEffect, useSyncExternalStore } from 'react';

import { TradingViewTechnicalAnalysis } from './ui/TerminalWidgets';
import { HRPChart } from './ui/HRPChart';
import { RESEARCH_PAPERS, PROPRIETARY_PAPERS } from '../data/papers';

const desktop = window.matchMedia('(min-width: 768px)');
function subscribe(onChange: () => void) {
  desktop.addEventListener('change', onChange);
  return () => desktop.removeEventListener('change', onChange);
}

interface PaperDetailProps {
  id: string;
}

export const ResearchPaperDetail = ({ id }: PaperDetailProps) => {
  const showEmbed = useSyncExternalStore(subscribe, () => desktop.matches);
  const allAvailablePapers = [...RESEARCH_PAPERS, ...PROPRIETARY_PAPERS];
  const paper = allAvailablePapers.find(p => p.id === id);
  const isProprietary = PROPRIETARY_PAPERS.some(p => p.id === id);

  useEffect(() => {
    if (paper?.pdfUrl?.endsWith('.html')) {
      window.location.href = paper.pdfUrl;
      return;
    }
    window.scrollTo(0, 0);
  }, [paper]);

  if (!paper) return <div className="p-20 text-center text-white">Paper not found.</div>;

  const pdf = paper.pdfUrl?.endsWith('.pdf') ? paper.pdfUrl : undefined;
  const reader = showEmbed && pdf && (
    <div className="focus-within:ring-2 focus-within:ring-primary">
      <iframe src={pdf + '#toolbar=1&navpanes=0&view=FitH'}
        className="w-full h-[max(30rem,calc(100dvh-220px))] border-none"
        title={paper.title} />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto pb-16 px-5 md:px-8">
      <div className="flex flex-wrap items-center gap-3 justify-between py-5">
        <a href="#research" className="inline-flex items-center min-h-11 text-muted hover:text-text">Back to research</a>
        {pdf && (
          <a href={pdf} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center min-h-11 px-5 font-semibold bg-primary text-background hover:bg-text">
            Open PDF
          </a>
        )}
      </div>
      <article>
        <header className="mb-8 max-w-4xl">
          <h1 className="text-3xl md:text-5xl tracking-tight leading-tight">{paper.title}</h1>
          <p className="mt-4 text-muted">
            {paper.author}{paper.date && ', ' + paper.date}
            {paper.inProgress && <span className="ml-3 text-primary">In progress</span>}
            {isProprietary && <span className="ml-3 text-primary">Confidential</span>}
          </p>
          {paper.description && <p className="mt-4 max-w-prose leading-relaxed">{paper.description}</p>}
        </header>
        {paper.reader && reader}
        <div className="max-w-prose mx-auto mt-10">
          {(paper.imageUrl && !paper.rawHtml) && (
            <div className="mb-20 border border-white/5 bg-surface p-1 max-w-3xl mx-auto shadow-2xl">
              <img src={paper.imageUrl} alt="Research Visual" className="w-full h-auto" />
            </div>
          )}

          {/* Abstract - only show if not rawHtml or if specifically requested */}
          {!paper.rawHtml && paper.abstract && (
            <section className="mb-20">
              <h2 className="text-3xl mb-5">Abstract</h2>
              <p className="text-lg text-text leading-relaxed font-sans font-medium tracking-tight">
                {paper.abstract}
              </p>
            </section>
          )}

          {/* Dynamic Content */}
          {paper.rawHtml ? (
            <div className="prose prose-invert max-w-none text-muted leading-relaxed font-sans space-y-10 prose-headings:text-white prose-headings:tracking-tight prose-p:mb-8" dangerouslySetInnerHTML={{ __html: paper.rawHtml }} />
          ) : (
            <div className="space-y-12 mb-12">
              {paper.content.map((section, idx) => (
                <section key={idx} className="border-t border-white/5 pt-12">
                  <h2 className="text-3xl font-bold mb-10 flex items-start gap-6 text-white tracking-tight">
                    <span className="text-primary text-sm mt-2">{idx + 1}.0</span>
                    {section.sectionTitle}
                  </h2>
                  <div className="space-y-8">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-muted leading-relaxed font-sans text-lg">{p}</p>
                    ))}
                  </div>

                  {section.code && (
                    <div className="my-8 bg-black/60 border border-white/10 p-6 rounded-none text-sm text-primary font-mono overflow-x-auto">
                      <div className="text-sm text-muted mb-3 pb-2 border-b border-white/10">
                        MAT Quantitative Algorithm Spec
                      </div>
                      <pre className="text-gray-300 leading-relaxed">
                        <code>{section.code}</code>
                      </pre>
                    </div>
                  )}
                  
                  {section.chartSymbol === 'HRP_VISUAL' ? (
                    <div className="my-10">
                      <HRPChart />
                    </div>
                  ) : section.chartSymbol && (
                    <div className="my-10 rounded-lg overflow-hidden border border-white/10">
                      <TradingViewTechnicalAnalysis symbol={section.chartSymbol} />
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

        </div>
        {!paper.reader && reader}
      </article>
    </div>
  );
};
