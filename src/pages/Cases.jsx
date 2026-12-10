import { Link } from 'react-router-dom';
import Card from '../Components/Card';
import Button from '../Components/Button';

function Cases() {
    return (
        <main className="container cases-page">

            <header className="cases-header">
                <span className="page-tag">The Case Archives</span>

                <h1>Explore Cases</h1>

                <p>
                    Every case holds a secret. Every clue brings
                    you closer to the truth.
                </p>
            </header>

            <section className="cases-search">
                <input
                    type="search"
                    className="search-input"
                    placeholder="Search investigations..."
                />
            </section>

            <section className="case-filters">
                <Button>All Cases</Button>
                <Button>Missing Persons</Button>
                <Button>Unexplained Deaths</Button>
                <Button>Homicides</Button>
                <Button>Mysteries</Button>
            </section>

            <section className="cases-grid">

                <Card className="case-card">
                    <span className="case-status">Unsolved</span>
                    <h2>The Disappearance</h2>
                    <p>Missing Person</p>
                    <p>Case #0145</p>

                    <Link to="/case-details" className="view-case-button">
                        View Case →
                    </Link>
                </Card>

                <Card className="case-card">
                    <span className="case-status">Classified</span>
                    <h2>The Last Call</h2>
                    <p>Unexplained Death</p>
                    <p>Case #4381</p>

                    <button className="view-case-button" disabled>
                        View Case →
                    </button>
                </Card>

                <Card className="case-card">
                    <span className="case-status">New</span>
                    <h2>The Silent Witness</h2>
                    <p>Double Homicide</p>
                    <p>Case #2377</p>

                    <button className="view-case-button" disabled>
                        View Case →
                    </button>
                </Card>

                <Card className="case-card">
                    <span className="case-status">Unsolved</span>
                    <h2>The Missing Barista</h2>
                    <p>Missing Person</p>
                    <p>Case #8321</p>

                    <button className="view-case-button" disabled>
                        View Case →
                    </button>
                </Card>

                <Card className="case-card">
                    <span className="case-status">Unsolved</span>
                    <h2>The Mystery at Cedarwood</h2>
                    <p>Mystery</p>
                    <p>Case #8483</p>

                    <button className="view-case-button" disabled>
                        View Case →
                    </button>
                </Card>

                <Card className="case-card">
                    <span className="case-status">Unsolved</span>
                    <h2>The Ruthless Fire</h2>
                    <p>Mystery</p>
                    <p>Case #3492</p>

                    <button className="view-case-button" disabled>
                        View Case →
                    </button>
                </Card>

            </section>

        </main>
    );
}

export default Cases;