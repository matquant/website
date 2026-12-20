import { Section } from './ui/Section';
import { hrpOptimization as paper } from '../papers/hrp-optimization';

export const AboutUs = () => (
  <>
    <Section id="featured" className="border-t border-white/10 bg-surface">
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-10 lg:gap-20 max-w-5xl mx-auto">
        <img src={paper.thumbnail} alt="" className="hidden md:block w-full" />
        <div>
          <h2 className="text-4xl lg:text-5xl leading-tight tracking-tight">{paper.title}</h2>
          <p className="mt-5 text-muted">{paper.author}, {paper.date}</p>
          <p className="mt-6 max-w-prose text-lg leading-relaxed">
            How do you turn a ranking of stocks into a diversified portfolio?
            This study uses a neural network to rank US equities and hierarchical risk parity to weight them.
          </p>
          <a href={'#research/' + paper.id} className="inline-flex items-center mt-6 min-h-12 font-semibold text-primary underline underline-offset-8 hover:text-text">
            Read the paper
          </a>
        </div>
      </div>
    </Section>
    <Section id="about">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl tracking-tight">About Michigan Algorithmic Traders</h2>
        <p className="mt-6 max-w-prose text-muted text-lg leading-relaxed">
          We reproduce published research and test how strategies perform on market data.
          Our members study statistical arbitrage, risk management and machine learning.
        </p>
      </div>
    </Section>
  </>
);
