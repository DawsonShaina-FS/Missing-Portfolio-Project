import { Link } from 'react-router-dom';
import Button from '../Components/Button';

function CaseDetails() {
    return (
        <main className="container case-details-page">

            <nav className="breadcrumb">
                <Link to="/">← Home</Link>
                <span> / The Disappearance</span>
            </nav>

            <article className="case-details">

                <header className="case-header">
                    <span className="case-category">
                        Missing Person
                    </span>

                    <h1>The Disappearance</h1>

                    <span className="case-number">Case #0145</span>
                    <span className="case-status">Unresolved</span>
                </header>

                <section className="case-description">
                    <p>
                        At 10:30 PM, Ciara Owens left her home to meet
                        her longtime friend, Jasmine Rose. She never
                        arrived. Less than an hour later, Ciara's phone
                        went silent. No calls, no messages, and no sign
                        of where she went. The following morning, her
                        purse, cell phone, and a single embellished
                        earring were discovered near an abandoned
                        parking lot just outside the city. Jasmine
                        claims Ciara never showed up. But someone
                        knows what happened that night.
                    </p>

                    <p>What really happened to Ciara Owens?</p>
                </section>

                <hr />

                <section className="case-information" >
                    <dl>
                        <dt>Last Seen</dt>
                        <dd>November 24, 2026</dd>

                        <dt>Location</dt>
                        <dd>Virginia Beach, VA</dd>

                        <dt>Age</dt>
                        <dd>22</dd>
                    </dl>
                </section>

                <div className="case-actions">

                    <Link to="/investigation-board" className="begin-investigation-button">
                        Begin Investigation
                    </Link>

                    <Button className="save-case-button">
                        Save Case
                    </Button>

                </div>

                <section className="evidence-locker">
                    <Link to="/evidence" className="evidence-locker-button">
                        Evidence Locker →
                    </Link>
                </section>

            </article>

        </main>
    );
}

export default CaseDetails;