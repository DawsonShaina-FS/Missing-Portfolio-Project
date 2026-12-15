import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Fuse from 'fuse.js';

import Card from '../Components/Card';
import Button from '../Components/Button';
import evidence from '../data/evidence';
import cases from '../data/cases';

const categories = [
    'All Evidence',
    'Photos',
    'Belongings',
    'Footage',
    'Documents'
];

function EvidenceSearch() {

    const { id = '0145' } = useParams();

    const selectedCase = cases.find(
        (item) => item.id === id
    );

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

    return (
        <EvidenceContent
            key={id}
            selectedCase={selectedCase}
        />
    );
}

function EvidenceContent({ selectedCase }) {

    const [selectedCategory, setSelectedCategory] =
        useState('All Evidence');

    const [selectedEvidence, setSelectedEvidence] =
        useState(null);

    const caseEvidence = evidence[selectedCase.id] || [];

    const fuse = new Fuse(caseEvidence, {
        keys: ['category'],
        useExtendedSearch: true
    });

    let filteredEvidence = caseEvidence;

    if (selectedCategory !== 'All Evidence') {
        filteredEvidence = fuse.search({
            category: `=${selectedCategory}`
        }).map((result) => result.item);
    }

    function filterEvidence(category) {
        setSelectedCategory(category);
        setSelectedEvidence(null);
    }

    function viewEvidence(id) {
        setSelectedEvidence(
            selectedEvidence === id ? null : id
        );
    }

    return (
        <main className="container evidence-page">

            <nav className="breadcrumb">
                <Link to="/cases">Investigations</Link>

                <span> / </span>

                <Link to={`/case-details/${selectedCase.id}`}>
                    {selectedCase.title}
                </Link>

                <span> / Evidence Locker</span>
            </nav>

            <header className="evidence-header">

                <span className="page-tag">
                    Case #{selectedCase.id}
                </span>

                <h1>Evidence Locker</h1>

                <h2>{selectedCase.title}</h2>

                <p>
                    Review collected evidence and uncover clues
                    relevant to your investigation.
                </p>

            </header>

            <section className="evidence-filters">

                {categories.map((category) => (
                    <Button
                        key={category}
                        className={
                            selectedCategory === category
                                ? 'evidence-filter active'
                                : 'evidence-filter'
                        }
                        onClick={() => filterEvidence(category)}
                    >
                        {category}
                    </Button>
                ))}

            </section>

            <p className="evidence-results">
                Showing {filteredEvidence.length} of{' '}
                {caseEvidence.length} evidence items
            </p>

            <section className="evidence-grid">

                {filteredEvidence.map((item) => (
                    <Card
                        key={item.id}
                        className="evidence-card"
                    >

                        <span className="evidence-type">
                            {item.type}
                        </span>

                        <h2>{item.title}</h2>

                        <p>Evidence #{item.id}</p>

                        <p>{item.description}</p>

                        <Button
                            className="view-evidence-button"
                            onClick={() => viewEvidence(item.id)}
                        >
                            {selectedEvidence === item.id
                                ? 'Hide Evidence'
                                : 'View Evidence'}
                        </Button>

                        {selectedEvidence === item.id && (
                            <div className="evidence-details">

                                <h3>Evidence Details</h3>

                                <p>{item.details}</p>

                            </div>
                        )}

                    </Card>
                ))}

            </section>

            {filteredEvidence.length === 0 && (
                <section className="no-evidence">

                    <h2>No Evidence Found</h2>

                    <p>
                        There is currently no evidence in this
                        category for this investigation.
                    </p>

                    <Button
                        onClick={() => filterEvidence('All Evidence')}
                    >
                        View All Evidence
                    </Button>

                </section>
            )}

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

        </main>
    );
}

export default EvidenceSearch;