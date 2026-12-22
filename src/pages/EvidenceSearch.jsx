import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Fuse from 'fuse.js';

import Card from '../Components/Card';
import Button from '../Components/Button';
import EvidenceModal from '../Components/EvidenceModal';

import evidence from '../Data/Evidence';
import cases from '../Data/Cases';
import evidenceDetails from '../Data/EvidenceDetails';

import Earring from '../assets/InvestigationBoard-2.jpeg';
import Footage from '../assets/InvestigationBoard-3.jpg';
import Purse from '../assets/InvestigationBoard-5.jpeg';
import Phone from '../assets/InvestigationBoard-6.jpg';
import Photograph from '../assets/DisappearanceViewCasePhoto.jpeg';
import WitnessStatement from '../assets/EvidenceSearchWitnessStatement.jpeg';

import './EvidenceSearch.css';

// categories users can filter the evidence by
const categories = [
    'All Evidence',
    'Photos',
    'Belongings',
    'Footage',
    'Documents'
];

// assigns each piece of evidence its corresponding image based on the evidence id
const evidenceImages = {
    '235-632': Purse,
    '235-633': Phone,
    '235-634': Earring,
    '235-635': Footage,
    '235-636': Photograph,
    '235-637': WitnessStatement
};

// reusable icons for evidence that doesnt have an image
// the icon displayed depends on the category of the evidence
function EvidenceIcon({ category }) {
    return (
        <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {category === 'Documents' ? (
                <>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                </>
            ) : category === 'Footage' ? (
                <>
                    <rect x="2" y="5" width="15" height="14" rx="2" />
                    <path d="m17 10 5-3v10l-5-3" />
                </>
            ) : category === 'Photos' ? (
                <>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                </>
            ) : (
                <>
                    <rect x="3" y="7" width="18" height="14" rx="2" />
                    <path d="M8 7V3h8v4M3 13h18" />
                </>
            )}
        </svg>
    );
}

function EvidenceSearch() {
    // gets the case id from the url
    const { id = '0145' } = useParams();

    // finds the investigation associated with the case id
    const selectedCase = cases.find(
        (item) => item.id === id
    );

    // displays a message if the case doesnt exist
    if (!selectedCase) {
        return (
            <main className="container evidence-page">
                <h1>Case Not Found</h1>

                <Link to="/cases">
                    Return to Investigations
                </Link>
            </main>
        );
    }

    // the key resets the evidence locker when switching between cases
    return (
        <EvidenceContent
            key={id}
            selectedCase={selectedCase}
        />
    );
}

function EvidenceContent({ selectedCase }) {
    // keeps track of which category the user selected
    const [selectedCategory, setSelectedCategory] =
        useState('All Evidence');

    // keeps track of which piece of evidence the user wants to view
    const [selectedEvidence, setSelectedEvidence] =
        useState(null);

    // retrieves only the evidence associated with the current investigation
    const caseEvidence = evidence[selectedCase.id] || [];

    // using fuse.js to filter the evidence by category
    const fuse = new Fuse(caseEvidence, {
        keys: ['category'],
        useExtendedSearch: true
    });

    let filteredEvidence = caseEvidence;

    // displays all evidence by default unless the user selects a specific category
    if (selectedCategory !== 'All Evidence') {
        filteredEvidence = fuse.search({
            category: `=${selectedCategory}`
        }).map((result) => result.item);
    }

    // updates the category and closes any previously selected evidence
    function filterEvidence(category) {
        setSelectedCategory(category);
        setSelectedEvidence(null);
    }

    // opens the modal for the piece of evidence the user clicked on
    function viewEvidence(item) {
        setSelectedEvidence(item);
    }

    return (
        <main className="container evidence-page">

            {/* allows the user to navigate back to the case details */}

            <nav className="breadcrumb">
                <Link to={`/case-details/${selectedCase.id}`}>
                    ← {selectedCase.title}
                </Link>

                <span> / Evidence Locker</span>
            </nav>

            {/* page heading and the case number for the current investigation */}

            <header className="evidence-header">
                <div className="evidence-heading">
                    <div>
                        <h1>Evidence Locker</h1>

                        <p>
                            Review collected evidence and uncover clues
                            relevant to your investigation.
                        </p>
                    </div>

                    <span className="evidence-case-tag">
                        Case #{selectedCase.id}
                    </span>
                </div>
            </header>

            {/* loops through the categories to create the filter buttons */}

            <section className="evidence-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={
                            selectedCategory === category
                                ? 'evidence-filter active'
                                : 'evidence-filter'
                        }
                        aria-pressed={selectedCategory === category}
                        onClick={() => filterEvidence(category)}
                    >
                        {category}
                    </button>
                ))}
            </section>

            {/* displays how many pieces of evidence are currently being shown */}

            <p className="evidence-results">
                Showing {filteredEvidence.length} of{' '}
                {caseEvidence.length} evidence items
            </p>

            {/* using my reusable card component to display each piece of evidence */}

            <section className="evidence-grid">
                {filteredEvidence.map((item) => (
                    <Card
                        key={item.id}
                        className="evidence-card"
                    >

                        {/* displays the evidence image or an icon if there isnt an image */}

                        <div className="evidence-image">
                            {evidenceImages[item.id] ? (
                                <img
                                    src={evidenceImages[item.id]}
                                    alt={item.title}
                                    loading="lazy"
                                />
                            ) : (
                                <div className="evidence-placeholder">
                                    <EvidenceIcon
                                        category={item.category}
                                    />

                                    <span>{item.type}</span>
                                </div>
                            )}

                            <span className="evidence-type">
                                {item.type}
                            </span>
                        </div>

                        {/* displays the title evidence number and a brief description */}

                        <div className="evidence-card-content">
                            <h2>{item.title}</h2>

                            <span className="evidence-number">
                                Evidence #{item.id}
                            </span>

                            <p className="evidence-description">
                                {item.description}
                            </p>

                            {/* allows users to view more information without leaving the page */}

                            <button
                                type="button"
                                className="view-evidence-button"
                                onClick={() => viewEvidence(item)}
                            >
                                View Evidence
                            </button>
                        </div>
                    </Card>
                ))}
            </section>

            {/* displays this message if there isnt any evidence in the selected category */}

            {filteredEvidence.length === 0 && (
                <section className="no-evidence">
                    <EvidenceIcon category={selectedCategory} />

                    <h2>No Evidence Found</h2>

                    <p>
                        There is currently no evidence in this
                        category for this investigation.
                    </p>

                    {/* resets the filter so the user can view all evidence again */}

                    <Button
                        className="view-all-evidence-button"
                        onClick={() => filterEvidence('All Evidence')}
                    >
                        View All Evidence
                    </Button>
                </section>
            )}

            {/* users can return to the case details or continue to the investigation board */}

            <section className="evidence-actions">
                <Link
                    to={`/case-details/${selectedCase.id}`}
                    className="back-to-case-button"
                >
                    ← Back to Case
                </Link>

                <Link
                    to={`/investigation-board/${selectedCase.id}`}
                    className="begin-investigation-button"
                >
                    Investigation Board →
                </Link>
            </section>

            {/* displays the modal with additional information about the selected evidence */}
            {/* passes the image and detailed evidence report into my modal component */}

            {selectedEvidence && (
                <EvidenceModal
                    item={selectedEvidence}
                    image={evidenceImages[selectedEvidence.id]}
                    information={evidenceDetails[selectedEvidence.id]}
                    onClose={() => setSelectedEvidence(null)}
                />
            )}
        </main>
    );
}

export default EvidenceSearch;