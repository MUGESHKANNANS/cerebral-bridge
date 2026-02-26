import { Brain } from 'lucide-react';

export default function Navbar() {
    return (
        <nav>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                <Brain size={28} color="var(--color-primary)" />
                Cerebral Bridge
            </div>

            <div className="nav-links" style={{ display: 'none', '@media (min-width: 768px)': { display: 'flex' } } as any}>
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#faq">FAQ</a>
            </div>

            <div>
                <button className="btn btn-secondary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}>Log In</button>
            </div>
        </nav>
    );
}
