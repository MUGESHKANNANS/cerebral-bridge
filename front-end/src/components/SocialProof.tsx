import { useState } from 'react';
import { Smile, ThumbsUp, Brain, Rocket, Lightbulb, Star, Zap, Award, Sparkles } from 'lucide-react';
import './SocialProof.css';

const testimonials1 = [
    {
        name: "Bilal Ahmed",
        role: "Computer Engineering Student",
        content: "Cerebral Bridge generated a dynamic roadmap for my Data Structures class. I finally understood dynamic programming without endlessly grinding LeetCode.",
        avatar: "https://i.pravatar.cc/100?img=11",
        icon: <Brain size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Saman Malik",
        role: "CS Undergrad",
        content: "The predictive knowledge graph perfectly mapped out my weaknesses in Operating Systems. It's like having an Ivy League TA tutoring you 24/7.",
        avatar: "https://i.pravatar.cc/100?img=5",
        icon: <Star size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Briana Patton",
        role: "Software Engineering Major",
        content: "This platform revolutionized my exam prep. Instead of reading my 800-page networking textbook, the AI mapped exactly the core concepts I was missing.",
        avatar: "https://i.pravatar.cc/100?img=9",
        icon: <Lightbulb size={28} color="#118BA8" strokeWidth={1.5} />
    }
];

const testimonials2 = [
    {
        name: "Omar Raza",
        role: "Computer Science Senior",
        content: "Implementing this platform was a game-changer for my capstone project. It quickly ingested all our research papers and synthesized the architecture patterns.",
        avatar: "https://i.pravatar.cc/100?img=12",
        icon: <Rocket size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Zainab Hussain",
        role: "AI & Machine Learning Student",
        content: "The Socratic tutor doesn't just hand you the code—it forces you to think through the algorithm logic yourself. I've become a much stronger developer.",
        avatar: "https://i.pravatar.cc/100?img=16",
        icon: <Award size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Aliza Khan",
        role: "Cybersecurity Analyst",
        content: "I imported my 400 cryptography lecture slides and Cerebral Bridge converted them into interactive retention missions in under a minute.",
        avatar: "https://i.pravatar.cc/100?img=20",
        icon: <Zap size={28} color="#118BA8" strokeWidth={1.5} />
    }
];

const testimonials3 = [
    {
        name: "Hassan Ali",
        role: "Full-Stack Dev Student",
        content: "Using this tool, my continuous learning pipeline improved dramatically. It adapts to my pace, especially when I'm tackling complex React concepts.",
        avatar: "https://i.pravatar.cc/100?img=8",
        icon: <ThumbsUp size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Farhan Siddiqui",
        role: "Computer Vision Researcher",
        content: "A beautifully structured interface combined with an insanely fast parsing engine. It handles complex mathematical notation from PDFs flawlessly.",
        avatar: "https://i.pravatar.cc/100?img=33",
        icon: <Sparkles size={28} color="#118BA8" strokeWidth={1.5} />
    },
    {
        name: "Sana Sheikh",
        role: "Data Science Masters",
        content: "They delivered a learning engine that actually adapts to my brain. Knowing exactly which statistical concepts I'm weak at before I take the test is a superpower.",
        avatar: "https://i.pravatar.cc/100?img=47",
        icon: <Smile size={28} color="#118BA8" strokeWidth={1.5} />
    }
];

const TestimonialCard = ({
    name, role, content, avatar, icon, onInteract, onLeave
}: {
    name: string, role: string, content: string, avatar: string, icon: React.ReactNode, onInteract: () => void, onLeave: () => void
}) => (
    <div
        className="testimonial-card-v"
        onMouseDown={onInteract}
        onMouseLeave={onLeave}
    >
        <div className="testimonial-quote-icon" style={{ opacity: 0.8, marginBottom: '1rem' }}>
            {icon}
        </div>
        <p>{content}</p>
        <div className="testimonial-author">
            <img src={avatar} alt={name} className="testimonial-avatar" loading="lazy" />
            <div className="testimonial-info">
                <h4>{name}</h4>
                <span>{role}</span>
            </div>
        </div>
    </div>
);

export default function SocialProof() {
    // Keeps track of which column is currently paused (1, 2, or 3)
    const [pausedCol, setPausedCol] = useState<number | null>(null);

    return (
        <section className="testimonials-section" id="social">
            <div className="testimonials-header">
                <h2>What our students say</h2>
                <p>See how the next generation of engineers is using Cerebral Bridge.</p>
            </div>

            <div className="testimonials-grid">
                {/* Column 1 */}
                <div className="testimonials-column">
                    <div
                        className="testimonial-track"
                        style={{ animationPlayState: pausedCol === 1 ? 'paused' : 'running' }}
                    >
                        {/* Render twice for infinite loop */}
                        {[...testimonials1, ...testimonials1].map((t, i) => (
                            <TestimonialCard
                                key={`c1-${i}`}
                                {...t}
                                onInteract={() => setPausedCol(1)}
                                onLeave={() => setPausedCol(null)}
                            />
                        ))}
                    </div>
                </div>

                {/* Column 2 */}
                <div className="testimonials-column">
                    <div
                        className="testimonial-track"
                        style={{ animationPlayState: pausedCol === 2 ? 'paused' : 'running' }}
                    >
                        {[...testimonials2, ...testimonials2].map((t, i) => (
                            <TestimonialCard
                                key={`c2-${i}`}
                                {...t}
                                onInteract={() => setPausedCol(2)}
                                onLeave={() => setPausedCol(null)}
                            />
                        ))}
                    </div>
                </div>

                {/* Column 3 */}
                <div className="testimonials-column">
                    <div
                        className="testimonial-track"
                        style={{ animationPlayState: pausedCol === 3 ? 'paused' : 'running' }}
                    >
                        {[...testimonials3, ...testimonials3].map((t, i) => (
                            <TestimonialCard
                                key={`c3-${i}`}
                                {...t}
                                onInteract={() => setPausedCol(3)}
                                onLeave={() => setPausedCol(null)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
