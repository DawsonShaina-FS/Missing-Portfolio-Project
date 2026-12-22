import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import Button from '../Components/Button';
import Card from '../Components/Card';
import WitnessProfile from '../Components/WitnessProfile';

import cases from '../Data/Cases';
import witnessStatements from '../Data/Witnesses';

import Disappearance from '../assets/DisappearanceViewCasePhoto.jpeg';
import LastCall from '../assets/LastCall.png';
import Witness from '../assets/Witness.jpeg';
import MissingBarista from '../assets/MissingBarista.jpeg';
import Cedarwood from '../assets/MysteryAtCedarwood.jpeg';
import RuthlessFire from '../assets/RuthlessFire.jpeg';

import './CaseDetails.css';

// assigns each investigation its corresponding image based on the case id
const caseImages = {
    '0145': Disappearance,
    '4381': LastCall,
    '2377': Witness,
    '8321': MissingBarista,
    '8483': Cedarwood,
    '3492': RuthlessFire
};

// roles assigned to the witnesses retrieved from the api
const witnessRoles = [
    'Potential Eyewitness',
    'Person of Interest',
    'Local Resident'
];

function CaseDetails() {
    // gets the case id from the url
    // defaults to the disappearance if an id isnt provided
    const { id = '0145' } = useParams();

    // finds the case associated with the id
    const selectedCase = cases.find(
        (item) => item.id === id
    );

    // displays this message if the case doesnt exist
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

    // resets the component when the user switches to another investigation
    return (
        <CaseContent
            key={id}
            selectedCase={selectedCase}
        />
    );
}

function CaseContent({ selectedCase }) {
    // keeps track of the witnesses and whether the api is still loading
    const [witnesses, setWitnesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // keeps track of which witness profile the user wants to view
    const [selectedWitness, setSelectedWitness] = useState(null);

    // retrieves the users saved investigations from local storage
    const [savedCases, setSavedCases] = useState(() => {
        try {
            const storedCases = localStorage.getItem(
                'missing-saved-cases'
            );

            if (storedCases) {
                return JSON.parse(storedCases);
            }

            // checks for cases saved using my previous local storage setup
            const previousCase = localStorage.getItem(
                'missing-saved-case'
            );

            return previousCase ? [previousCase] : [];
        } catch {
            return [];
        }
    });

    // checks if the user has already saved this investigation
    const savedCase = savedCases.includes(selectedCase.id);

    // using the random user api to retrieve three potential witnesses for each case
    useEffect(() => {
        const controller = new AbortController();

        async function fetchWitnesses() {
            try {
                // using the case id as part of the seed so each case has consistent witness profiles
                const response = await fetch(
                    `https://randomuser.me/api/1.4/?results=3&nat=us&seed=missing${selectedCase.id}`,
                    { signal: controller.signal }
                );

                // checks if the request was successful
                if (!response.ok) {
                    throw new Error('Unable to retrieve witnesses.');
                }

                // converts the response to json and stores the witnesses
                const data = await response.json();

                setWitnesses(data.results);
            } catch (error) {
                // displays an error if the witnesses couldnt be retrieved
                if (error.name !== 'AbortError') {
                    setError('Unable to load potential witnesses.');
                }
            } finally {
                // stops displaying the loading message once the request is finished
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchWitnesses();

        // cancels the request if the user leaves the page or switches cases
        return () => controller.abort();
    }, [selectedCase.id]);

    // allows the user to save or remove an investigation from their profile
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

        // saves the updated list so the user doesnt lose their saved cases after refreshing
        localStorage.setItem(
            'missing-saved-cases',
            JSON.stringify(updatedCases)
        );

        setSavedCases(updatedCases);
    }

    // separates the first word from the rest of the title so i can style them differently
    const [firstWord, ...remainingWords] =
        selectedCase.title.split(' ');

    return (
        <main className="container case-details-page">

            {/* breadcrumb that allows the user to return to all investigations */}

            <nav className="breadcrumb">
                <Link to="/cases">← Investigations</Link>
                <span> / {selectedCase.title}</span>
            </nav>

            <article className="case-details">

                {/* main case overview with the image on the left and information on the right */}

                <section className="case-overview">
                    <section className="case-image-container">
                        <img
                            className="case-main-image"
                            src={caseImages[selectedCase.id]}
                            alt={`Illustration for ${selectedCase.title}`}
                        />
                    </section>

                    <section className="case-overview-content">

                        {/* displays the case category title number and current status */}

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

                        {/* gives the user some background information about the investigation */}

                        <section className="case-description">
                            <p>{selectedCase.description}</p>

                            <p className="case-question">
                                {selectedCase.question}
                            </p>
                        </section>

                        {/* additional information associated with the case */}

                        <section className="case-information">
                            <div className="case-info-grid">

                                {/* displays the date and changes the heading depending on the type of case */}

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

                                {/* location associated with the investigation */}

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

                                {/* age of the person associated with the case */}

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

                        {/* buttons that allow users to interact with the current investigation */}

                        <section className="case-actions">

                            {/* takes the user to the investigation board for this specific case */}

                            <Link
                                to={`/investigation-board/${selectedCase.id}`}
                                className="begin-investigation-button"
                            >
                                Begin Investigation
                                <span>→</span>
                            </Link>

                            {/* using my reusable button component to save or remove a case */}

                            <Button
                                className="save-case-button"
                                onClick={toggleSavedCase}
                            >
                                {savedCase
                                    ? 'Remove Saved Case'
                                    : 'Save Case'}
                            </Button>

                            {/* takes the user to the evidence associated with this case */}

                            <Link
                                to={`/evidence/${selectedCase.id}`}
                                className="evidence-locker-button"
                            >
                                Evidence Locker
                            </Link>
                        </section>
                    </section>
                </section>

                {/* potential witnesses retrieved from the random user api */}

                <section className="case-witnesses">
                    <h2>Potential Witnesses</h2>

                    <p>
                        Review individuals who may have information
                        relevant to this investigation.
                    </p>

                    {/* letting users know that the witness profiles arent real case participants */}

                    <p className="witness-disclaimer">
                        These profiles are randomly generated for
                        fictional investigation purposes.
                    </p>

                    {/* displays a message while waiting for the api to return the witnesses */}

                    {loading && (
                        <p>Loading potential witnesses...</p>
                    )}

                    {/* displays an error message if the api request fails */}

                    {error && (
                        <p className="witness-error">{error}</p>
                    )}

                    {/* using my reusable card component to display each witness */}

                    <div className="witness-grid">
                        {witnesses.map((witness, index) => (
                            <Card
                                key={witness.login.uuid}
                                className="witness-card"
                            >

                                {/* profile image retrieved from the api */}

                                <img
                                    src={witness.picture.medium}
                                    alt={`${witness.name.first} ${witness.name.last}`}
                                />

                                <div className="witness-details">

                                    {/* displays the witnesses name and assigned role */}

                                    <h3>
                                        {witness.name.first}{' '}
                                        {witness.name.last}
                                    </h3>

                                    <p>{witnessRoles[index]}</p>

                                    {/* opens the witness profile and retrieves their fictional statement and notes */}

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

            {/* displays my witness profile modal when the user clicks view profile */}
            {/* allows users to review statements and investigator notes without leaving the page */}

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