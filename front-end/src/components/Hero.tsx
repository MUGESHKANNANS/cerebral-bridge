import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
    return (
        <section className="container py-32" style={{ position: 'relative', textAlign: 'center' }}>
            <div className="hero-bg"></div>
            <div className="hero-mesh"></div>

            <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                <div className="badge">
                    ✨ Model 2.0: Now with Predictive Knowledge Mapping
                </div>

                <h1 className="text-gradient">
                    Learn at the speed of thought.
                </h1>

                <p className="lead" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
                    Skip the generic curriculum. Cerebral Bridge dynamically generates hyper-personalized study paths using adaptive AI, ensuring you master complex subjects 3x faster.
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <button className="btn btn-primary">
                        Join the Waitlist <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>

                    <button className="btn btn-secondary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <PlayCircle size={20} /> View Demo
                    </button>
                </div>
            </div>
        </section>
    );
}
