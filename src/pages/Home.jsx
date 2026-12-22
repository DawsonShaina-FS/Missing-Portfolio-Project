import { Link } from 'react-router-dom';
import Card from '../Components/Card';
import './Home.css';

function Home() {
    return (
        <main className="home-page">

            <section className="hero">
                <section className="container hero-content">

                    <span className="hero-tag">
                        Interactive Investigation Platform
                    </span>

                    <h1>
                        EVERY CLUE <br />
                        HAS A <span>STORY.</span>
                    </h1>

                    <p>
                        Explore fictional cases. Examine evidence.
                        Uncover the truth.
                    </p>

                    <Link to="/cases" className="explore-cases-button">
                        Explore Cases
                    </Link>

                </section>
            </section>

            <section className="container home-content">

                <section className="featured-investigations">

                    <header className="section-header">
                        <h2>Featured Investigations</h2>
                        <Link to="/cases">View All →</Link>
                    </header>

                    <section className="featured-grid">

                        <Card className="featured-card">
                            <span className="case-status">Unsolved</span>
                            <h3>The Disappearance</h3>
                            <p>Missing Person Case #0145</p>

                            <Link to="/case-details/0145">
                                View Case →
                            </Link>
                        </Card>

                        <Card className="featured-card">
                            <span className="case-status">Classified</span>
                            <h3>The Last Call</h3>
                            <p>Unexplained Death Case #4381</p>

                            <Link to="/case-details/4381">
                                View Case →
                            </Link>
                        </Card>

                        <Card className="featured-card">
                            <span className="case-status">New</span>
                            <h3>The Silent Witness</h3>
                            <p>Double Homicide Case #2377</p>

                            <Link to="/case-details/2377">
                                View Case →
                            </Link>
                        </Card>

                    </section>

                </section>

                <section className="community-banner">

                    <section className="community-content">

                        <h2>
                            Become a Part <br />
                            of the Investigation
                        </h2>

                        <p>Search. Investigate. Share Your Theory.</p>

                        <Link
                            to="/profile"
                            className="join-community-button"
                        >
                            Join The Community <span>→</span>
                        </Link>

                    </section>

                    <section className="community-stats">

                        <section className="community-stat">

                            <svg
                                className="community-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <circle cx="10" cy="10" r="7" />
                                <path d="m15 15 7 7" />
                            </svg>

                            <h3>125+</h3>
                            <p>Active Cases</p>

                        </section>

                        <section className="community-stat">

                            <svg
                                className="community-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="9" r="3" fill="currentColor" />
                                <path
                                    d="M5 19c0-7 14-7 14 0"
                                    fill="currentColor"
                                />
                            </svg>

                            <h3>44k+</h3>
                            <p>Investigators</p>

                        </section>

                    </section>

                </section>



                <section className="home-bottom">

                    <section className="recently-added">

                        <header className="section-header">
                            <h2>Recently Added</h2>
                            <Link to="/cases">View All →</Link>
                        </header>

                        <div className="recent-cases">

                            <Link
                                to="/case-details/8321"
                                className="recent-case"
                            >
                                <h3>The Missing Barista</h3>
                                <p>Case #8321 | Unsolved</p>
                                <span>2h ago</span>
                            </Link>

                            <Link
                                to="/case-details/8483"
                                className="recent-case"
                            >
                                <h3>The Mystery at Cedarwood</h3>
                                <p>Case #8483 | Unsolved</p>
                                <span>3h ago</span>
                            </Link>

                            <Link
                                to="/case-details/3492"
                                className="recent-case"
                            >
                                <h3>The Ruthless Fire</h3>
                                <p>Case #3492 | Unsolved</p>
                                <span>4h ago</span>
                            </Link>

                        </div>

                    </section>

                    <section className="quick-links">

                        <h2>Quick Links</h2>

                        <section className="quick-links-grid">

                            <Link to="/profile" className="quick-link">
                                <span className="quick-link-icon">⚙</span>
                                Settings
                            </Link>

                            <Link to="/cases" className="quick-link">
                                <svg
                                    className="quick-link-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    <circle cx="10" cy="10" r="7" />
                                    <path d="m15 15 7 7" />
                                </svg>
                                Cases
                            </Link>

                            <Link to="/about" className="quick-link">
                                <span className="quick-link-icon">?</span>
                                Help / FAQs
                            </Link>

                        </section>

                    </section>

                </section>

            </section>

        </main >
    );
}

export default Home;