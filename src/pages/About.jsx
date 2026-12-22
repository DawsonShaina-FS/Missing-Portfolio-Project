import { Link } from 'react-router-dom';
import Card from '../Components/Card';

import './About.css';

// steps explaining how users can complete an investigation
const investigationSteps = [
    {
        number: '01',
        title: 'Choose an Investigation',
        description:
            'Browse available cases and select a mystery that interests you.'
    },
    {
        number: '02',
        title: 'Examine the Evidence',
        description:
            'Explore photographs, belongings, documents, witness statements, and surveillance footage.'
    },
    {
        number: '03',
        title: 'Connect the Clues',
        description:
            'Use the interactive Investigation Board to connect evidence and reconstruct the timeline of events.'
    },
    {
        number: '04',
        title: 'Submit Your Theory',
        description:
            'Develop your own explanation, submit your theory, and receive feedback based on the available evidence.'
    }
];

// questions users might have about the application and how everything works
const frequentlyAskedQuestions = [
    {
        question: 'Are the investigations real?',
        answer:
            'No. All investigations, scenarios, and evidence are fictional and created for entertainment purposes. Witness profiles are randomly generated through an external API.'
    },
    {
        question: 'How do I start an investigation?',
        answer:
            'Visit the Cases page, select an investigation that interests you, and click Begin Investigation.'
    },
    {
        question: 'What is the Evidence Locker?',
        answer:
            'The Evidence Locker contains photographs, belongings, documents, surveillance footage, and other evidence relevant to your selected investigation. Select View Evidence to examine detailed evidence reports.'
    },
    {
        question: 'How does the Investigation Board work?',
        answer:
            'The Investigation Board allows you to move evidence, create connections between clues, review the timeline, and organize your findings. Your connections and evidence positions are automatically saved.'
    },
    {
        question: 'How is my theory evaluated?',
        answer:
            'Your submitted theory is evaluated using keywords associated with the fictional case solution and supporting evidence. You will receive feedback indicating whether your theory is correct, close, or incorrect.'
    },
    {
        question: 'Can I save my investigations?',
        answer:
            'Yes. Select Save Case on the Case Details page to add an investigation to your profile. Saved investigations and investigation progress are stored locally in your browser.'
    },
    {
        question: 'Where can I manage my profile?',
        answer:
            'Visit the Profile page to update your profile information, review saved investigations, and view your investigation history.'
    },
    {
        question: 'Will my progress be saved?',
        answer:
            'Yes. Your investigation progress is stored using Local Storage. Clearing your browser data or switching to another browser may remove or prevent access to your saved progress.'
    }
];

function About() {
    return (
        <main className="container about-page">

            {/* hero section with a button that takes the user to all investigations */}

            <header className="about-hero">
                <div className="about-hero-content">
                    <span className="about-eyebrow">
                        BEHIND THE INVESTIGATION
                    </span>

                    <h1>
                        EVERY MYSTERY
                        <br />
                        DESERVES AN <span>ANSWER.</span>
                    </h1>

                    <p>
                        Look beyond the obvious. Question everything.
                        Uncover the truth, one clue at a time.
                    </p>

                    <Link
                        to="/cases"
                        className="about-primary-button"
                    >
                        Explore Investigations →
                    </Link>
                </div>
            </header>

            {/* gives users a better understanding of what missing is and why i created it */}

            <section className="about-introduction">
                <div className="about-introduction-content">
                    <span className="about-eyebrow">
                        OUR PURPOSE
                    </span>

                    <h2>
                        What is <span>MISSING?</span>
                    </h2>

                    <p>
                        MISSING is an interactive fictional investigation
                        platform designed for mystery enthusiasts,
                        curious minds, and critical thinkers.
                    </p>

                    <p>
                        Step into the role of an investigator as you
                        explore fictional cases, examine evidence,
                        connect clues, and develop your own theories
                        about what happened.
                    </p>

                    <p>
                        Our goal is to create an immersive experience
                        that encourages critical thinking, creativity,
                        and problem solving.
                    </p>
                </div>

                {/* background image for this section is being added through css */}

                <div
                    className="about-introduction-image"
                    role="img"
                    aria-label="Fictional investigation workspace"
                />
            </section>

            {/* explains how the application works for users who havent investigated a case yet */}

            <section className="how-it-works">
                <div className="about-section-heading">
                    <span className="about-eyebrow">
                        THE INVESTIGATION PROCESS
                    </span>

                    <h2>How It Works</h2>

                    <p>
                        Every investigation begins with a question.
                        What you discover next is up to you.
                    </p>
                </div>

                {/* looping through the investigation steps instead of creating each card individually */}

                <div className="how-it-works-grid">
                    {investigationSteps.map((step) => (
                        <Card
                            key={step.number}
                            className="step-card"
                        >
                            <span className="step-number">
                                {step.number}
                            </span>

                            <div className="step-divider" />

                            <h3>{step.title}</h3>

                            <p>{step.description}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* wanted to make it clear to users that none of these investigations are real */}

            <section className="about-disclaimer">
                <div className="about-disclaimer-icon">
                    <svg
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 11v6M12 7h.01" />
                    </svg>
                </div>

                <div>
                    <h3>Fictional Investigations</h3>

                    <p>
                        MISSING is designed for entertainment and
                        educational purposes. All investigations,
                        scenarios, and evidence are fictional.
                        Any resemblance to actual events is coincidental.
                    </p>
                </div>
            </section>

            {/* help section for users who have questions about the application */}

            <section className="faq-section" id="faq">
                <div className="about-section-heading">
                    <span className="about-eyebrow">
                        INVESTIGATOR SUPPORT
                    </span>

                    <h2>Help / FAQs</h2>

                    <p>
                        Everything you need to know before beginning
                        your next investigation.
                    </p>
                </div>

                {/* looping through the questions and their corresponding answers */}
                {/* using details and summary so users can expand and collapse each question without needing additional state */}

                <div className="faq-container">
                    {frequentlyAskedQuestions.map((item) => (
                        <details
                            key={item.question}
                            className="faq-item"
                        >
                            <summary>
                                <span>{item.question}</span>

                                {/* plus and minus icon styled through css */}

                                <span
                                    className="faq-toggle"
                                    aria-hidden="true"
                                />
                            </summary>

                            <p>{item.answer}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* gives users another opportunity to begin an investigation without having to scroll back up */}

            <section className="about-call">
                <div className="about-call-content">
                    <span className="about-eyebrow">
                        YOUR NEXT CASE AWAITS
                    </span>

                    <h2>
                        Ready to uncover the <span>truth?</span>
                    </h2>

                    <p>
                        Somewhere between the evidence and the
                        unanswered questions lies the truth.
                        It's your turn to find it.
                    </p>

                    <Link
                        to="/cases"
                        className="about-primary-button"
                    >
                        Begin Your Investigation →
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default About;