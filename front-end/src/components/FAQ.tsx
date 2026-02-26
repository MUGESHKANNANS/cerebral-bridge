import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        q: "How does the AI personalize my path?",
        a: "By analyzing your diagnostic quiz and continuous interaction, our LLM maps your cognitive patterns to build a personalized knowledge graph. As you progress, the graph reveals concept mastery."
    },
    {
        q: "Can I integrate it with Canvas or Blackboard?",
        a: "Yes! Cerebral Bridge allows bulk export and import from legacy LMS platforms. Our seamless parser grabs assignments, syllabus data, and quizzes with a 99% accuracy rate."
    },
    {
        q: "Is my data private?",
        a: "Absolutely. Student data is encrypted at rest and in transit. We never sell your personal information or utilize it to train public AI models without your explicit opt-in."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <section className="container py-24" id="faq">
            <div className="text-center mb-12">
                <h2 className="text-gradient">Frequently Asked Questions</h2>
            </div>

            <div style={{ maxWidth: '768px', margin: '0 auto' }}>
                {faqs.map((faq, i) => (
                    <div key={i} className={`faq-item ${openIndex === i ? 'active' : ''}`}>
                        <button
                            className="faq-question"
                            onClick={() => toggle(i)}
                            aria-expanded={openIndex === i}
                        >
                            {faq.q}
                            <ChevronDown className="faq-icon" size={20} />
                        </button>
                        <div className="faq-answer">
                            <p>{faq.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
