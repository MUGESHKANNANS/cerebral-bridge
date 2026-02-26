import { Brain, FileText, Activity, Layers } from 'lucide-react';

export default function Features() {
  return (
    <section className="container py-24" id="features">
      <div className="text-center mb-8">
        <h2 className="text-gradient">Intelligence that adapts to your brain.</h2>
        <p className="lead" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Discover the core AI features that differentiate Cerebral Bridge from legacy learning platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div className="badge mb-4"><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)', display: 'inline-block' }}></span> Always On</div>
          <Activity size={32} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Dynamic Curriculum</h3>
          <p className="lead mt-4">
            Our AI rewrites your syllabus in real-time based on your weak points, ensuring no wasted effort.
            Instead of a fixed sequence, your path continually re-optimizes.
          </p>
        </div>

        <div className="glass-card">
          <div className="badge mb-4">Socratic</div>
          <Brain size={32} color="var(--color-secondary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Socratic AI Tutor</h3>
          <p className="lead mt-4">
            Stuck on a concept? Chat with a specialized AI that guides you to the answer instead of just giving it.
          </p>
        </div>

        <div className="glass-card">
          <div className="badge mb-4">Predictive</div>
          <Layers size={32} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Knowledge Graph</h3>
          <p className="lead mt-4">
            Visualize your knowledge gaps before your professor does, mapped out in a beautiful neural matrix.
          </p>
        </div>

        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div className="badge mb-4">Integrations</div>
          <FileText size={32} color="var(--color-primary)" style={{ marginBottom: '1.5rem' }} />
          <h3>Seamless Asset Sync</h3>
          <p className="lead mt-4">
            Drag and drop your PDFs, slide decks, and Canvas exports. We'll automatically ingest, parse, and structure your learning units in under a minute.
          </p>
        </div>
      </div>
    </section>
  );
}
