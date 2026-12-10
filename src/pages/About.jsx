import { Link } from 'react-router-dom';
import Card from '../Components/Card';

function About() {
    return (
        <main className="container about-page">

            <header className="about-header">

                <h1>About MISSING</h1>

                <p>Every clue has a story.</p>
            </header>



            <section className="about-introduction">

                <h2>What is MISSING?</h2>

                <p>
                    MISSING is an interactive fictional investigation
                    platform designed for mystery enthusiasts,
                    curious minds, and critical thinkers.
                </p>

                <p>
                    Users can explore fictional investigations,
                    examine evidence, connect clues, and develop
                    their own theories about what happened.
                </p>

                <p>
                    Our goal is to create an immersive experience
                    that encourages critical thinking, creativity,
                    and problem solving.
                </p>

            </section>



            <section className="how-it-works">

                <h2>How It Works</h2>

                <section className="how-it-works-grid">

                    <Card className="step-card">
                        <span>01</span>
                        <h3>Choose an Investigation</h3>
                        <p>
                            Browse available cases and select
                            an investigation that interests you.
                        </p>
                    </Card>

                    <Card className="step-card">
                        <span>02</span>
                        <h3>Examine the Evidence</h3>
                        <p>
                            Explore photographs, belongings,
                            documents, and surveillance footage.
                        </p>
                    </Card>

                    <Card className="step-card">
                        <span>03</span>
                        <h3>Connect the Clues</h3>
                        <p>
                            Use the Investigation Board to
                            connect evidence and examine
                            the timeline of events.
                        </p>
                    </Card>

                    <Card className="step-card">
                        <span>04</span>
                        <h3>Submit Your Theory</h3>
                        <p>
                            Develop your own explanation of
                            what happened based on the evidence.
                        </p>
                    </Card>

                </section>

            </section>





            <section className="about-call">

                <h2>Ready to uncover the truth?</h2>

                <p>Your next investigation awaits.</p>

                <Link to="/cases" className="explore-cases-button">
                    Explore Cases →
                </Link>

            </section>



            <section className="faq-section" id="faq">

                <h2>Help / FAQs</h2>

                <p>Find answers to frequently asked questions.</p>

                <div className="faq-container">

                    <div className="faq-item">
                        <button>
                            Are the investigations real? +
                        </button>
                        <p>
                            No. All investigations, characters,
                            and evidence are fictional.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            How do I start an investigation? +
                        </button>
                        <p>
                            Visit the Cases page, select a case,
                            and click Begin Investigation.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            What is the Evidence Locker? +
                        </button>
                        <p>
                            The Evidence Locker contains evidence
                            and clues related to your selected case.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            How does the Investigation Board work? +
                        </button>
                        <p>
                            The Investigation Board allows users
                            to examine clues, connect evidence,
                            and review the timeline.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            How will AI analyze my theory? +
                        </button>
                        <p>
                            The planned AI feature will review
                            your theory and expand upon your ideas
                            based on the available evidence.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            Can I save my investigations? +
                        </button>
                        <p>
                            Saving investigations and tracking
                            progress through your profile are
                            planned features.
                        </p>
                    </div>

                    <div className="faq-item">
                        <button>
                            Where can I manage my account? +
                        </button>
                        <p>
                            Visit your profile to access your
                            account settings and preferences.
                        </p>
                    </div>

                </div>

            </section>

        </main>
    );
}

export default About;