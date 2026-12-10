import { Link } from 'react-router-dom';
import Card from '../Components/Card';
import Button from '../Components/Button';

function EvidenceSearch() {
    return (
        <main className="container evidence-page">

            <nav className="crumb">
                <Link to="/investigation-board">
                    ← Investigation Board
                </Link>
                <span> / Evidence Locker</span>
            </nav>

            <header className="evidence-header">
                <h1>Evidence Locker</h1>
                <p>Case #0145 - The Disappearance</p>
            </header>

            <section className="evidence-filters">
                <Button>All Evidence</Button>
                <Button>Photos</Button>
                <Button>Belongings</Button>
                <Button>Footage</Button>
                <Button>Documents</Button>
            </section>

            <section className="evidence-grid">

                <Card className="evidence-card">
                    <h2>Recovered Purse</h2>
                    <span className="evidence-type">Physical Evidence</span>
                    <p>Evidence #235-632</p>
                    <p>Recovered victim's purse at 9:05 AM</p>
                    <Button>View Evidence →</Button>
                </Card>

                <Card className="evidence-card">
                    <h2>Recovered Phone</h2>
                    <span className="evidence-type">Digital Evidence</span>
                    <p>Evidence #235-633</p>
                    <p>Recovered victim's phone at 9:30 AM</p>
                    <Button>View Evidence →</Button>
                </Card>

                <Card className="evidence-card">
                    <h2>Recovered Earring</h2>
                    <span className="evidence-type">Physical Evidence</span>
                    <p>Evidence #235-634</p>
                    <p>Recovered victim's single earring at 9:45 AM</p>
                    <Button>View Evidence →</Button>
                </Card>

                <Card className="evidence-card">
                    <h2>Street Camera Footage</h2>
                    <span className="evidence-type">Video Evidence</span>
                    <p>Evidence #235-635</p>
                    <p>Victim is seen walking down Clove Blvd at 11:10 PM</p>
                    <Button>View Evidence →</Button>
                </Card>

            </section>

        </main>
    );
}

export default EvidenceSearch;