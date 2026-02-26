export default function HowItWorks() {
    return (
        <section className="container py-24" id="how-it-works">
            <div className="text-center mb-8">
                <h2 className="text-gradient">From signup to mastery in three steps.</h2>
            </div>

            <div className="timeline">
                <div className="timeline-step">
                    <div className="step-number">1</div>
                    <h3>Upload Your Syllabus</h3>
                    <p className="lead mt-4">
                        Drag and drop course materials, PDFs, or past exams. Cerebral Bridge parses everything instantly.
                    </p>
                </div>

                <div className="timeline-step">
                    <div className="step-number">2</div>
                    <h3>AI Maps Your Brain</h3>
                    <p className="lead mt-4">
                        Take a 5-minute diagnostic. The engine maps your current knowledge state and finds your gaps.
                    </p>
                </div>

                <div className="timeline-step">
                    <div className="step-number">3</div>
                    <h3>Follow the Bridge</h3>
                    <p className="lead mt-4">
                        Execute daily, bite-sized missions tailored entirely to you. Master subjects 3x faster.
                    </p>
                </div>
            </div>
        </section>
    );
}
