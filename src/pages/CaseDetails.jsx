import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import Button from '../Components/Button';
import Card from '../Components/Card';
import cases from '../Data/Cases';
import witnessStatements from '../Data/Witnesses';

import WitnessProfile from '../Components/WitnessProfile';

import Disappearance from '../assets/DisappearanceViewCasePhoto.jpeg';
import LastCall from '../assets/LastCall.png';
import Witness from '../assets/Witness.jpeg';
import MissingBarista from '../assets/MissingBarista.jpeg';
import Cedarwood from '../assets/MysteryAtCedarwood.jpeg';
import RuthlessFire from '../assets/RuthlessFire.jpeg';

import './CaseDetails.css';

// Images associated with each investigation
const caseImages = {
    '0145': Disappearance,
    '4381': LastCall,
    '2377': Witness,
    '8321': MissingBarista,
    '8483': Cedarwood,
    '3492': RuthlessFire
};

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

    const [selectedWitness, setSelectedWitness] = useState(null);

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

    // Retrieve potential witnesses from the Random User API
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

    // Add or remove an investigation from saved cases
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

    // Separate the first word from the rest of the title
    const [firstWord, ...remainingWords] =
        selectedCase.title.split(' ');

    return (
        <main className="container case-details-page">

            <nav className="breadcrumb">
                <Link to="/cases">← Investigations</Link>
                <span> / {selectedCase.title}</span>
            </nav>

            <article className="case-details">

                {/* Main case overview */}
                <section className="case-overview">

                    <section className="case-image-container">

                        <img
                            className="case-main-image"
                            src={caseImages[selectedCase.id]}
                            alt={`Illustration for ${selectedCase.title}`}
                        />

                    </section>

                    <section className="case-overview-content">

                        <header className="case-header">

                            <span className="case-category">
                                {selectedCase.type}
                            </span>

                            <h1>
                                {firstWord}{' '}
                                <span>
                                    {remainingWords.join(' ')}
                                </span>
                            </h1>

                            <div className="case-badges">

                                <span className="case-number">
                                    Case #{selectedCase.id}
                                </span>

                                <span
                                    className={`case-status ${selectedCase.status.toLowerCase()}`}
                                >
                                    {selectedCase.status === 'Unsolved'
                                        ? 'Unresolved'
                                        : selectedCase.status}
                                </span>

                            </div>

                        </header>

                        <section className="case-description">

                            <p>{selectedCase.description}</p>

                            <p className="case-question">
                                {selectedCase.question}
                            </p>

                        </section>

                        {/* Case information */}
                        <section className="case-information">

                            <div className="case-info-grid">

                                <div className="case-info-card">

                                    <svg
                                        className="case-info-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden="true"
                                    >
                                        <rect
                                            x="3"
                                            y="5"
                                            width="18"
                                            height="16"
                                            rx="2"
                                        />
                                        <path d="M7 2v6M17 2v6M3 10h18" />
                                        <circle
                                            cx="8"
                                            cy="15"
                                            r="1.5"
                                            fill="currentColor"
                                        />
                                    </svg>

                                    <div>
                                        <h3>
                                            {selectedCase.type === 'Missing Person'
                                                ? 'Last Seen'
                                                : 'Incident Date'}
                                        </h3>
                                        <p>{selectedCase.date}</p>
                                    </div>

                                </div>

                                <div className="case-info-card">

                                    <svg
                                        className="case-info-icon"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 2a9 9 0 0 0-9 9c0 6 9 12 9 12s9-6 9-12a9 9 0 0 0-9-9zm0 12a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                                    </svg>

                                    <div>
                                        <h3>Location</h3>
                                        <p>{selectedCase.location}</p>
                                    </div>

                                </div>

                                <div className="case-info-card">

                                    <svg
                                        className="case-info-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <circle
                                            cx="12"
                                            cy="9"
                                            r="3"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M5 19c0-7 14-7 14 0"
                                            fill="currentColor"
                                        />
                                    </svg>

                                    <div>
                                        <h3>Age</h3>
                                        <p>{selectedCase.age}</p>
                                    </div>

                                </div>

                            </div>

                        </section>

                        {/* Investigation actions */}
                        <section className="case-actions">

                            <Link
                                to={`/investigation-board/${selectedCase.id}`}
                                className="begin-investigation-button"
                            >
                                Begin Investigation
                                <span>→</span>
                            </Link>

                            <Button
                                className="save-case-button"
                                onClick={toggleSavedCase}
                            >
                                {savedCase
                                    ? 'Remove Saved Case'
                                    : 'Save Case'}
                            </Button>

                            <Link
                                to={`/evidence/${selectedCase.id}`}
                                className="evidence-locker-button"
                            >
                                Evidence Locker
                            </Link>

                        </section>

                    </section>

                </section>

                {/* Potential witnesses retrieved from API */}
                <section className="case-witnesses">

                    <h2>Potential Witnesses</h2>

                    <p>
                        Review individuals who may have information
                        relevant to this investigation.
                    </p>

                    <p className="witness-disclaimer">
                        These profiles are randomly generated for
                        fictional investigation purposes.
                    </p>

                    {loading && (
                        <p>Loading potential witnesses...</p>
                    )}

                    {error && (
                        <p className="witness-error">{error}</p>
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

                                <div className="witness-details">

                                    <h3>
                                        {witness.name.first}{' '}
                                        {witness.name.last}
                                    </h3>

                                    <p>{witnessRoles[index]}</p>

                                    <button
                                        type="button"
                                        className="view-witness-button"
                                        onClick={() => setSelectedWitness({
                                            witness,
                                            role: witnessRoles[index],
                                            information: witnessStatements[
                                                selectedCase.id
                                            ][index]
                                        })}
                                    >
                                        View Profile →
                                    </button>

                                </div>

                            </Card>

                        ))}

                    </div>

                </section>

            </article>


            {selectedWitness && (
                <WitnessProfile
                    witness={selectedWitness.witness}
                    role={selectedWitness.role}
                    information={selectedWitness.information}
                    caseId={selectedCase.id}
                    onClose={() => setSelectedWitness(null)}
                />
            )}


        </main>
    );
}

export default CaseDetails;