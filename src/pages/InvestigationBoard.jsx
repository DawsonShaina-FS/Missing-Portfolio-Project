import { Link } from 'react-router-dom';
import Card from '../Components/Card';
import Button from '../Components/Button';

function InvestigationBoard() {
    return (
        <main className="container investigation-board-page">

            <nav className="crumb" >
                <Link to="/case-details">← The Disappearance</Link>
                <span> / Investigation Board</span>
            </nav>

            <header className="investigation-header">
                <h1>Investigation Board</h1>
                <p>cnnect the evidence..</p>
            </header>

            <section className="investigation-layout" aria-label="Investigation">

                <aside className="investigation-sidebar">

                    <Card className="timeline">
                        <h2>Timeline</h2>

                        <section className="timeline-list">
                            <div>
                                <h3>10:42 PM</h3>
                                <p>Last confirmed sighting</p>
                                <p>Walking down her street</p>
                            </div>

                            <div>
                                <h3>10:45 PM</h3>
                                <p>Street camera captures Ciara Owens</p>
                            </div>

                            <div>
                                <h3>11:00 PM</h3>
                                <p>Ciara stops by the local diner frantically</p>
                            </div>

                            <div>
                                <h3>12:00 AM</h3>
                                <p>Belongings discovered</p>
                            </div>
                        </section>
                    </Card>

                    <Link to="/evidence" className="evidence-locker-button">
                        Evidence Locker
                    </Link>

                </aside>

                <section className="investigation-workspace" aria-label="Investigation workspace">

                    <section className="evidence-board">
                        <h2>Evidence Board</h2>

                        <ul>
                            <li>Recovered Purse</li>
                            <li>Local Diner</li>
                            <li>Ciara Owens</li>
                            <li>Street Camera Sighting</li>
                            <li>Recovered Earring</li>
                        </ul>
                    </section>

                    <Card className="your-theory">
                        <h2>Your Theory</h2>

                        <textarea
                            className="theory-input"
                            aria-label="Your theory"
                            placeholder="What do you think happened?"
                        />

                        <Button className="submit-theory-button">
                            Submit Theory
                        </Button>
                    </Card>

                </section>

            </section>

        </main>
    );
}

export default InvestigationBoard;