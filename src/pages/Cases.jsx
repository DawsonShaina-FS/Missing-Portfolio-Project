import { useState } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';

import Card from '../Components/Card';
import Button from '../Components/Button';
import cases from '../data/cases';

const categories = [
    'All Cases',
    'Missing Persons',
    'Unexplained Deaths',
    'Homicides',
    'Mysteries'
];

const fuse = new Fuse(cases, {
    keys: ['title', 'type', 'id', 'status', 'person', 'location'],
    threshold: 0.3
});

function Cases() {

    const [search, setSearch] = useState('');

    const [selectedCategory, setSelectedCategory] =
        useState('All Cases');

    let filteredCases = cases;

    if (search.trim() !== '') {
        filteredCases = fuse.search(search.trim()).map(
            (result) => result.item
        );
    }

    if (selectedCategory !== 'All Cases') {
        filteredCases = filteredCases.filter(
            (item) => item.category === selectedCategory
        );
    }

    function clearFilters() {
        setSearch('');
        setSelectedCategory('All Cases');
    }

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
                    aria-label="Search investigations"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />
            </section>

            <section className="case-filters">

                {categories.map((category) => (
                    <Button
                        key={category}
                        className={
                            selectedCategory === category
                                ? 'case-filter active'
                                : 'case-filter'
                        }
                        onClick={() =>
                            setSelectedCategory(category)
                        }
                    >
                        {category}
                    </Button>
                ))}

            </section>

            <p className="case-results">
                Showing {filteredCases.length} of {cases.length} cases
            </p>

            <section className="cases-grid">

                {filteredCases.map((item) => (
                    <Card
                        key={item.id}
                        className="case-card"
                    >
                        <span className="case-status">
                            {item.status}
                        </span>

                        <h2>{item.title}</h2>

                        <p>{item.type}</p>

                        <p>Case #{item.id}</p>

                        <Link
                            to={`/case-details/${item.id}`}
                            className="view-case-button"
                        >
                            View Case →
                        </Link>

                    </Card>
                ))}

            </section>

            {filteredCases.length === 0 && (
                <section className="no-cases">

                    <h2>No cases found</h2>

                    <p>
                        Try a different search or select another
                        case category.
                    </p>

                    <Button onClick={clearFilters}>
                        Clear Filters
                    </Button>

                </section>
            )}

        </main>
    );
}

export default Cases;