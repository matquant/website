import { useState, useEffect } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { RESEARCH_PAPERS, PROPRIETARY_PAPERS } from '../data/papers';
import { ProprietaryAuthModal } from './ProprietaryAuthModal';

export const ResearchPage = () => {
  const [activeTab, setActiveTab] = useState<'public' | 'proprietary'>('public');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('mat_proprietary_auth') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleProprietaryClick = () => {
    if (isAuthenticated) {
      setActiveTab('proprietary');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setActiveTab('proprietary');
  };

  return (
    <div className="min-h-screen bg-background pt-6 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Header & Navigation */}
        <div className="mb-12">
          <button 
            onClick={() => window.location.hash = ''}
            className="flex items-center gap-2 text-muted hover:text-white transition-colors min-h-11 mb-5 text-sm"
          >
            Home
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
                Research
              </h1>
            </div>

            {/* Segmented View Switcher Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                aria-pressed={activeTab === 'public'}
                onClick={() => setActiveTab('public')}
                className={`px-5 py-3 text-sm font-bold transition-colors flex items-center gap-2 ${
                  activeTab === 'public'
                    ? 'bg-white text-black shadow-lg'
                    : 'bg-surface text-muted hover:text-white border border-white/10'
                }`}
              >
                Public archive
              </button>

              <button
                aria-pressed={activeTab === 'proprietary'}
                onClick={handleProprietaryClick}
                className={`px-5 py-3 text-sm font-bold transition-colors flex items-center gap-2 ${
                  activeTab === 'proprietary'
                    ? 'bg-primary text-black shadow-lg'
                    : 'bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20'
                }`}
              >
                {isAuthenticated ? (
                  <>
                    <Unlock size={14} />
                    Proprietary research
                  </>
                ) : (
                  <>
                    <Lock size={14} />
                    Proprietary research
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tab 1: Public archive */}
        {activeTab === 'public' && (
          <div className="divide-y divide-white/10">
            {RESEARCH_PAPERS.map((paper, index) => (
              <a key={paper.id} href={'#research/' + paper.id}
                className="group grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-6 md:gap-12 items-center py-8 hover:bg-surface">
                {paper.thumbnail && (
                  <img src={paper.thumbnail} alt="" loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-28 sm:w-full" />
                )}
                <div className="sm:col-start-2 max-w-3xl">
                  <h2 className="text-3xl lg:text-4xl leading-tight group-hover:text-primary transition-colors">
                    {paper.title}
                  </h2>
                  <p className="mt-3 text-muted">{paper.author}{paper.date && ', ' + paper.date}</p>
                  {paper.description && <p className="mt-4 max-w-prose">{paper.description}</p>}
                  <p className="mt-5 text-primary font-semibold">
                    {paper.inProgress ? 'View work in progress' : 'Read paper'}
                  </p>
                </div>
              </a>
            ))}
            <div className="py-10">
              <h2 className="text-3xl">Proprietary research</h2>
              <p className="my-4 text-muted">High-frequency trading and statistical arbitrage. Member access only.</p>
              <button onClick={handleProprietaryClick} className="min-h-12 font-semibold text-primary hover:text-text">
                {isAuthenticated ? 'Open repository' : 'Unlock with password'}
              </button>
            </div>
          </div>
        )}
        {activeTab === 'proprietary' && (
          <div className="divide-y divide-white/10">
            {PROPRIETARY_PAPERS.map(paper => (
              <a key={paper.id} href={paper.pdfUrl?.endsWith('.html') ? paper.pdfUrl : '#research/' + paper.id}
                className="block py-8 hover:text-primary">
                <h2 className="text-3xl">{paper.title}</h2>
                <p className="mt-4 text-primary">Access dashboard</p>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Proprietary Password Modal */}
      {isAuthModalOpen && (
        <ProprietaryAuthModal
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
};
