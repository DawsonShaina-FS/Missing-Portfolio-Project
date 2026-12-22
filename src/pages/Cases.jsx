import { useState } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';

import Card from '../Components/Card';
import Button from '../Components/Button';
import cases from '../Data/Cases';

import Disappearance from '../assets/Disapperance.jpg';
import LastCall from '../assets/LastCall.png';
import Witness from '../assets/Witness.jpeg';
import MissingBarista from '../assets/MissingBarista.jpeg';
import Cedarwood from '../assets/MysteryAtCedarwood.jpeg';
import RuthlessFire from '../assets/RuthlessFire.jpeg';

import './Cases.css';

// assigns each investigation its corresponding image based on the case id
const caseImages = {
    '0145': Disappearance,
    '4381': LastCall,
    '2377': Witness,
    '8321': MissingBarista,
    '8483': Cedarwood,
    '3492': RuthlessFire
};

// categories users can filter the investigations by
const categories = [
    'All Cases',
    'Missing Persons',
    'Unexplained Deaths',
    'Homicides',
    'Mysteries'
];

// using fuse.js so users can search for cases using more than just the title
// the threshold allows for slight differences or misspelled words
const fuse = new Fuse(cases, {
    keys: [
        'title',
        'type',
        'id',
        'status',
        'person',
        'location'
    ],
    threshold: 0.3
});

function Cases() {
    // keeps track of what the user enters into the search bar
    const [search, setSearch] = useState('');

    // displays all cases by default until the user selects a category
    const [selectedCategory, setSelectedCategory] =
        useState('All Cases');

    let filteredCases = cases;

    // uses fuse.js to find cases that match what the user searched for
    if (search.trim() !== '') {
        filteredCases = fuse.search(search.trim()).map(
            (result) => result.item
        );
    }

    // filters the search results based on the category selected
    if (selectedCategory !== 'All Cases') {
        filteredCases = filteredCases.filter(
            (item) => item.category === selectedCategory
        );
    }

    // clears the search and resets the category so all cases are displayed again
    function clearFilters() {
        setSearch('');
        setSelectedCategory('All Cases');
    }

    return (
        <main className="container cases-page">

            {/* heading and brief description at the top of the page */}

            <header className="cases-header">
                <span className="cases-page-tag">
                    THE CASE ARCHIVES
                </span>

                <h1>
                    EXPLORE <span>CASES.</span>
                </h1>

                <p>
                    Every case holds a secret. Every clue brings
                    you closer to the truth.
                </p>
            </header>

            {/* search bar that allows users to search through all investigations */}

            <section className="cases-search">
                <svg
                    className="cases-search-icon"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <circle cx="10.5" cy="10.5" r="7" />
                    <path d="m16 16 5 5" />
                </svg>

                <input
                    type="search"
                    className="search-input"
                    placeholder="Search investigations..."
                    aria-label="Search investigations"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />

                {/* only displays the clear button if the user has entered something */}

                {search && (
                    <button
                        type="button"
                        className="clear-search-button"
                        aria-label="Clear search"
                        onClick={() => setSearch('')}
                    >
                        ×
                    </button>
                )}
            </section>

            {/* loops through the categories to create the filter buttons */}

            <section className="case-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={
                            selectedCategory === category
                                ? 'case-filter active'
                                : 'case-filter'
                        }
                        aria-pressed={selectedCategory === category}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </section>

            {/* displays how many investigations match the users search and selected category */}

            <div className="case-results-header">
                <p className="case-results" role="status">
                    Showing {filteredCases.length} of{' '}
                    {cases.length} investigations
                </p>

                {/* only displays the clear filters button if a filter or search is being used */}

                {(search || selectedCategory !== 'All Cases') && (
                    <button
                        type="button"
                        className="reset-case-filters"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {/* using my reusable card component to display each investigation */}

            <section className="cases-grid">
                {filteredCases.map((item) => (
                    <Card
                        key={item.id}
                        className="case-card"
                    >

                        {/* displays the case image along with its status and type */}

                        <div className="case-card-image">
                            <img
                                src={caseImages[item.id]}
                                alt={`Illustration for ${item.title}`}
                                loading="lazy"
                            />

                            <span
                                className={`case-card-status ${item.status.toLowerCase()}`}
                            >
                                {item.status}
                            </span>

                            <span className="case-card-category">
                                {item.type}
                            </span>
                        </div>

                        {/* information displayed underneath the case image */}

                        <div className="case-card-content">
                            <span className="case-card-number">
                                CASE #{item.id}
                            </span>

                            <h2>{item.title}</h2>

                            <p className="case-card-description">
                                {item.description}
                            </p>

                            {/* displays the location associated with the investigation */}

                            <div className="case-card-location">
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    aria-hidden="true"
                                >
                                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" />
                                    <circle cx="12" cy="10" r="2.5" />
                                </svg>

                                <span>{item.location}</span>
                            </div>

                            {/* uses the case id to take the user to the correct case details page */}

                            <Link
                                to={`/case-details/${item.id}`}
                                className="view-case-button"
                            >
                                View Case
                                <span>→</span>
                            </Link>
                        </div>
                    </Card>
                ))}
            </section>

            {/* what the user sees if no cases match their search or selected category */}

            {filteredCases.length === 0 && (
                <section className="no-cases">
                    <svg
                        width="54"
                        height="54"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        aria-hidden="true"
                    >
                        <circle cx="10" cy="10" r="7" />
                        <path d="m15 15 6 6M7 10h6" />
                    </svg>

                    <h2>No Cases Found</h2>

                    <p>
                        We couldn't find an investigation matching
                        your search. Try a different keyword or
                        select another category.
                    </p>

                    {/* using my reusable button to reset the search and filters */}

                    <Button
                        className="clear-filters-button"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </Button>
                </section>
            )}

            {/* reminding users that none of the investigations are real */}

            <footer className="cases-disclaimer">
                All investigations are fictional and created
                for entertainment purposes.
            </footer>
        </main>
    );
}

export default Cases;