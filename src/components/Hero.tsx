import { Button } from './ui/Button';
import { WireBackground } from './ui/WireBackground';

export const Hero = ({ onViewResearch }: { onViewResearch: () => void }) => (
  <section className="relative overflow-hidden px-5 py-14 md:py-16 text-center">
    <WireBackground />
    <div className="relative max-w-3xl mx-auto">
      <img src="/MainLogo.png" alt="" className="mx-auto h-20 md:h-24 mb-7" />
      <h1 className="text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-none">
        From paper<br />to portfolio.
      </h1>
      <p className="max-w-lg mx-auto my-7 text-lg md:text-xl leading-relaxed text-muted">
        University of Michigan students testing quantitative trading strategies against real market data.
      </p>
      <Button onClick={onViewResearch} size="lg" className="mx-auto">View research</Button>
      <p className="mt-4 text-sm text-muted">Applications are currently closed.</p>
    </div>
  </section>
);
