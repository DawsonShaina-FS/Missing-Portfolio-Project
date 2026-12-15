import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import Button from '../Components/Button';
import Card from '../Components/Card';
import cases from '../data/cases';

const witnessRoles = [
    'Potential Eyewitness',
    'Person of Interest',
    'Local Resident'
];

function CaseDetails() {

    const { id = '0145' } = useParams();

    const selectedCase = cases.find(
        (item) => item.id === id
    );

    if (!selectedCase) {
        return (
            <main className="container case-details-page">
                <h1>Case Not Found</h1>
                <p>The requested investigation could not be found.</p>

                <Link to="/cases">
                    Return to Investigations
                </Link>
            </main>
        );
    }

    return (
        <CaseContent
            key={id}
            selectedCase={selectedCase}
        />
    );
}

function CaseContent({ selectedCase }) {

    const [witnesses, setWitnesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [savedCases, setSavedCases] = useState(() => {
        try {
            const storedCases = localStorage.getItem(
                'missing-saved-cases'
            );

            if (storedCases) {
                return JSON.parse(storedCases);
            }

            const previousCase = localStorage.getItem(
                'missing-saved-case'
            );

            return previousCase ? [previousCase] : [];

        } catch {
            return [];
        }
    });

    const savedCase = savedCases.includes(selectedCase.id);

    useEffect(() => {

        const controller = new AbortController();

        async function fetchWitnesses() {
            try {
                const response = await fetch(
                    `https://randomuser.me/api/1.4/?results=3&nat=us&seed=missing${selectedCase.id}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve witnesses.');
                }

                const data = await response.json();

                setWitnesses(data.results);

            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError('Unable to load potential witnesses.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchWitnesses();

        return () => controller.abort();

    }, [selectedCase.id]);

    function toggleSavedCase() {

        let updatedCases;

        if (savedCase) {
            updatedCases = savedCases.filter(
                (id) => id !== selectedCase.id
            );
        } else {
            updatedCases = [
                ...savedCases,
                selectedCase.id
            ];
        }

        localStorage.setItem(
            'missing-saved-cases',
            JSON.stringify(updatedCases)
        );

        setSavedCases(updatedCases);
    }

    return (
        <main className="container case-details-page">

            <nav className="breadcrumb">
                <Link to="/cases">← Investigations</Link>
                <span> / {selectedCase.title}</span>
            </nav>

            <article className="case-details">

                <header className="case-header">

                    <span className="case-category">
                        {selectedCase.type}
                    </span>

                    <h1>{selectedCase.title}</h1>

                    <span className="case-number">
                        Case #{selectedCase.id}
                    </span>

                    <span className="case-status">
                        {selectedCase.status}
                    </span>

                </header>

                <section className="case-description">

                    <p>{selectedCase.description}</p>

                    <h2>{selectedCase.question}</h2>

                </section>

                <section className="case-information">

                    <h2>Case Information</h2>

                    <div className="case-info-grid">

                        <Card className="case-info-card">
                            <h3>Subject</h3>
                            <p>{selectedCase.person}</p>
                        </Card>

                        <Card className="case-info-card">
                            <h3>Age</h3>
                            <p>{selectedCase.age}</p>
                        </Card>

                        <Card className="case-info-card">
                            <h3>Incident Date</h3>
                            <p>{selectedCase.date}</p>
                        </Card>

                        <Card className="case-info-card">
                            <h3>Location</h3>
                            <p>{selectedCase.location}</p>
                        </Card>

                    </div>

                </section>

                <section className="case-actions">

                    <Link
                        to={`/investigation-board/${selectedCase.id}`}
                        className="begin-investigation-button"
                    >
                        Begin Investigation →
                    </Link>

                    <Link
                        to={`/evidence/${selectedCase.id}`}
                        className="evidence-locker-button"
                    >
                        Evidence Locker
                    </Link>

                    <Button
                        className="save-case-button"
                        onClick={toggleSavedCase}
                    >
                        {savedCase
                            ? 'Remove Saved Case'
                            : 'Save Case'}
                    </Button>

                </section>

                <section className="case-witnesses">

                    <h2>Potential Witnesses</h2>

                    <p>
                        Review individuals who may have information
                        relevant to this investigation.
                    </p>

                    <p>
                        These profiles are randomly generated for
                        fictional investigation purposes.
                    </p>

                    {loading && (
                        <p>Loading potential witnesses...</p>
                    )}

                    {error && (
                        <p>{error}</p>
                    )}

                    <div className="witness-grid">

                        {witnesses.map((witness, index) => (
                            <Card
                                key={witness.login.uuid}
                                className="witness-card"
                            >
                                <img
                                    src={witness.picture.medium}
                                    alt={`${witness.name.first} ${witness.name.last}`}
                                />

                                <h3>
                                    {witness.name.first}{' '}
                                    {witness.name.last}
                                </h3>

                                <p>{witnessRoles[index]}</p>

                            </Card>
                        ))}

                    </div>

                </section>

            </article>

        </main>
    );
}

export default CaseDetails;