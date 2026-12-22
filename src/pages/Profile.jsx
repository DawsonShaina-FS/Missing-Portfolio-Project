import { useState } from 'react';
import { Link } from 'react-router-dom';

import Button from '../Components/Button';
import Card from '../Components/Card';
import cases from '../Data/Cases';

import profileImage from '../assets/Profile.jpg';
import Disappearance from '../assets/Disapperance.jpg';
import LastCall from '../assets/LastCall.png';
import Witness from '../assets/Witness.jpeg';
import MissingBarista from '../assets/MissingBarista.jpeg';
import Cedarwood from '../assets/MysteryAtCedarwood.jpeg';
import RuthlessFire from '../assets/RuthlessFire.jpeg';

import './Profile.css';

// assigns an image to each investigation based on the case id
const caseImages = {
    '0145': Disappearance,
    '4381': LastCall,
    '2377': Witness,
    '8321': MissingBarista,
    '8483': Cedarwood,
    '3492': RuthlessFire
};

// retrieves saved data from local storage
// uses the default value if nothing has been saved yet
function getSavedData(key, defaultValue) {
    try {
        const storedData = localStorage.getItem(key);

        return storedData
            ? JSON.parse(storedData)
            : defaultValue;
    } catch {
        return defaultValue;
    }
}

// reusable component for the different icons used throughout the profile page
function ProfileIcon({ name }) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {name === 'folder' && (
                <path d="M3 5h6l3 3h9v12H3z" />
            )}

            {name === 'check' && (
                <path d="m4 12 5 5L20 6" />
            )}

            {name === 'achievement' && (
                <>
                    <circle cx="12" cy="12" r="10" />
                    <path
                        d="m12 5 2 4.5 5 .5-3.5 3.5 1 5L12 16l-4.5 2.5 1-5L5 10l5-.5z"
                        fill="currentColor"
                        stroke="none"
                    />
                </>
            )}

            {name === 'bookmark' && (
                <path
                    d="M6 3h12v18l-6-4-6 4z"
                    fill="currentColor"
                    stroke="none"
                />
            )}

            {name === 'history' && (
                <>
                    <path d="M3 12a9 9 0 1 1 9 9" />
                    <path d="M3 5v7h7M12 7v5l4 2" />
                </>
            )}

            {name === 'edit' && (
                <path d="m15 4 5 5M4 15 15 4a3.5 3.5 0 0 1 5 5L9 20l-6 1z" />
            )}

            {name === 'settings' && (
                <>
                    <path d="m10 2-1 3-3 1-3-1-2 4 3 2v3l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-3-2v-3l2-2-2-4-3 1-3-1-1-3z" />
                    <circle cx="12" cy="12" r="3" />
                </>
            )}
        </svg>
    );
}

function Profile() {
    // retrieves the users name and email from local storage
    // uses my default profile information if nothing has been saved
    const [displayName, setDisplayName] = useState(
        () => localStorage.getItem('missing-display-name')
            || 'Shaina Dawson'
    );

    const [email, setEmail] = useState(
        () => localStorage.getItem('missing-email')
            || 'Abc123@gmail.com'
    );

    // keeps the profile information from changing until the user clicks save
    const [savedName, setSavedName] = useState(displayName);
    const [savedEmail, setSavedEmail] = useState(email);
    const [settingsMessage, setSettingsMessage] = useState('');

    // retrieves all the investigations the user has saved
    const [savedCases, setSavedCases] = useState(() => {
        const storedCases = getSavedData(
            'missing-saved-cases',
            null
        );

        if (Array.isArray(storedCases)) {
            return storedCases;
        }

        // checks for cases saved using my previous local storage setup
        const previousCase = localStorage.getItem(
            'missing-saved-case'
        );

        return previousCase ? [previousCase] : [];
    });

    // retrieves the users investigation history
    const [history] = useState(() =>
        getSavedData('missing-investigation-history', [])
    );

    // retrieves the cases the user has successfully solved
    const [solvedCases] = useState(() =>
        getSavedData('missing-solved-cases', [])
    );

    // matches the saved case ids with the actual case information
    const savedInvestigations = cases.filter(
        (item) => savedCases.includes(item.id)
    );

    // displays the most recent investigations first
    // also retrieves the information associated with each case
    const investigationHistory = [...history]
        .reverse()
        .map((entry) => ({
            ...entry,
            caseDetails: cases.find(
                (item) => item.id === entry.id
            )
        }))
        .filter((entry) => entry.caseDetails);

    // users earn achievements for saving starting and solving investigations
    const achievements = [
        savedInvestigations.length > 0,
        investigationHistory.length > 0,
        solvedCases.length > 0
    ].filter(Boolean).length;

    // increases the users investigator level every time they solve a case
    const investigatorLevel = 1 + solvedCases.length;

    // removes a case from saved investigations and updates local storage
    function removeSavedCase(id) {
        const updatedCases = savedCases.filter(
            (caseId) => caseId !== id
        );

        localStorage.setItem(
            'missing-saved-cases',
            JSON.stringify(updatedCases)
        );

        setSavedCases(updatedCases);
    }

    // focuses on the display name field when the user clicks edit profile
    function editProfile() {
        const nameInput = document.getElementById('display-name');

        nameInput?.focus();
        setSettingsMessage('');
    }

    // saves the users updated profile information
    function saveSettings(event) {
        event.preventDefault();

        // makes sure neither of the required fields are empty
        if (!displayName.trim() || !email.trim()) {
            setSettingsMessage(
                'Please complete all required fields.'
            );
            return;
        }

        // checks that the email contains an @ symbol
        if (!email.includes('@')) {
            setSettingsMessage(
                'Please enter a valid email address.'
            );
            return;
        }

        // saves the information so it isnt lost when the page is refreshed
        localStorage.setItem(
            'missing-display-name',
            displayName.trim()
        );

        localStorage.setItem(
            'missing-email',
            email.trim()
        );

        // updates the information displayed at the top of the profile
        setSavedName(displayName.trim());
        setSavedEmail(email.trim());

        setSettingsMessage(
            'Your profile has been updated successfully.'
        );
    }

    return (
        <main className="container profile-page">

            {/* breadcrumb that allows the user to return to the home page */}

            <nav className="profile-breadcrumb">
                <Link to="/">← Home</Link>
                <span> / Account Settings</span>
            </nav>

            {/* displays a welcome message using the users first name */}

            <header className="profile-header">
                <div>
                    <h1>
                        Welcome back, {savedName.split(' ')[0]}.
                    </h1>

                    <p>
                        Manage your profile, investigations,
                        and preferences.
                    </p>
                </div>

                <Button
                    className="edit-profile-button"
                    onClick={editProfile}
                >
                    <ProfileIcon name="edit" />
                    Edit Profile
                </Button>
            </header>

            {/* profile information and investigation stats */}

            <Card className="stats-card">
                <div className="profile-info">
                    <img
                        src={profileImage}
                        alt="Profile"
                        className="profile-img"
                    />

                    <div className="profile-details">
                        <h2>{savedName}</h2>
                        <p>{savedEmail}</p>

                        <span className="investigator-level">
                            <span>★</span>
                            Investigator Level: {investigatorLevel}
                        </span>
                    </div>
                </div>

                {/* displays the total number of cases the user has solved */}

                <div className="profile-stat">
                    <ProfileIcon name="folder" />
                    <h2>{solvedCases.length}</h2>
                    <p>Solved Cases</p>
                </div>

                {/* total number of investigations the user has started */}

                <div className="profile-stat">
                    <ProfileIcon name="check" />
                    <h2>{investigationHistory.length}</h2>
                    <p>Investigations</p>
                </div>

                {/* achievements earned based on the users activity */}

                <div className="profile-stat achievement-stat">
                    <ProfileIcon name="achievement" />
                    <h2>{achievements}</h2>
                    <p>Achievements</p>
                </div>
            </Card>

            <section className="profile-grid">

                {/* investigations the user has bookmarked */}

                <Card className="saved-investigations">
                    <div className="profile-card-header">
                        <div className="profile-card-title">
                            <ProfileIcon name="bookmark" />
                            <h2>Saved Investigations</h2>
                        </div>

                        <Link
                            to="/cases"
                            className="profile-view-all"
                        >
                            Browse Cases →
                        </Link>
                    </div>

                    {/* displays this message if the user hasnt saved any cases */}

                    {savedInvestigations.length === 0 && (
                        <div className="profile-empty-state">
                            <ProfileIcon name="bookmark" />

                            <h3>No Saved Investigations</h3>

                            <p>
                                Save an investigation to return
                                to it later.
                            </p>

                            <Link to="/cases">
                                Explore Cases →
                            </Link>
                        </div>
                    )}

                    {/* loops through the saved investigations and displays each case */}

                    <div className="profile-case-list">
                        {savedInvestigations.map((item) => (
                            <div
                                key={item.id}
                                className="saved-case"
                            >
                                <Link
                                    to={`/case-details/${item.id}`}
                                    className="profile-case-link"
                                >
                                    <img
                                        src={caseImages[item.id]}
                                        alt={item.title}
                                        className="profile-case-thumbnail"
                                    />

                                    <div className="profile-case-details">
                                        <h3>{item.title}</h3>
                                        <p>Case #{item.id}</p>
                                    </div>
                                </Link>

                                {/* allows the user to remove a case from their saved investigations */}

                                <button
                                    type="button"
                                    className="remove-case-button"
                                    aria-label={`Remove ${item.title} from saved investigations`}
                                    title="Remove saved investigation"
                                    onClick={() => removeSavedCase(item.id)}
                                >
                                    <ProfileIcon name="bookmark" />
                                </button>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* displays investigations the user has started or completed */}

                <Card className="investigation-history">
                    <div className="profile-card-header">
                        <div className="profile-card-title">
                            <ProfileIcon name="history" />
                            <h2>Investigation History</h2>
                        </div>
                    </div>

                    <p className="profile-card-subtitle">
                        View your past activity.
                    </p>

                    {/* displays this if the user hasnt started an investigation yet */}

                    {investigationHistory.length === 0 && (
                        <div className="profile-empty-state">
                            <ProfileIcon name="history" />

                            <h3>No Investigation History</h3>

                            <p>
                                Your activity will appear here
                                once you begin an investigation.
                            </p>

                            <Link to="/cases">
                                Begin an Investigation →
                            </Link>
                        </div>
                    )}

                    {/* users can click on a previous investigation to return to their board */}

                    <div className="profile-case-list">
                        {investigationHistory.map((item) => (
                            <div
                                key={item.id}
                                className="investigation-item"
                            >
                                <Link
                                    to={`/investigation-board/${item.id}`}
                                    className="profile-case-link"
                                >
                                    <img
                                        src={caseImages[item.id]}
                                        alt={item.caseDetails.title}
                                        className="profile-case-thumbnail"
                                    />

                                    <div className="profile-case-details">
                                        <h3>{item.caseDetails.title}</h3>

                                        <p>
                                            {/* changes the color depending on whether the case is completed */}

                                            <span
                                                className={
                                                    item.status === 'Completed'
                                                        ? 'history-completed'
                                                        : 'history-in-progress'
                                                }
                                            >
                                                {item.status}
                                            </span>

                                            {' | '}
                                            {item.date}
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* account settings where users can update their personal information */}

                <Card className="account-settings">
                    <div className="profile-card-header">
                        <div className="profile-card-title">
                            <ProfileIcon name="settings" />
                            <h2>Account Settings</h2>
                        </div>
                    </div>

                    <p className="profile-card-subtitle">
                        Update your account information.
                    </p>

                    <form
                        className="profile-settings-form"
                        onSubmit={saveSettings}
                    >

                        {/* allows the user to change their display name */}

                        <div className="settings-field">
                            <label htmlFor="display-name">
                                Display Name
                            </label>

                            <input
                                type="text"
                                id="display-name"
                                value={displayName}
                                required
                                onChange={(event) => {
                                    setDisplayName(event.target.value);
                                    setSettingsMessage('');
                                }}
                            />

                            <label
                                htmlFor="display-name"
                                className="settings-arrow"
                                aria-label="Edit display name"
                            >
                                →
                            </label>
                        </div>

                        {/* allows the user to update their email address */}

                        <div className="settings-field">
                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                value={email}
                                required
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setSettingsMessage('');
                                }}
                            />

                            <label
                                htmlFor="email"
                                className="settings-arrow"
                                aria-label="Edit email address"
                            >
                                →
                            </label>
                        </div>

                        {/* displays a message after the user attempts to save their changes */}

                        <div className="settings-footer">
                            <p
                                className="settings-message"
                                role="status"
                            >
                                {settingsMessage}
                            </p>

                            <button
                                type="submit"
                                className="save-settings-button"
                            >
                                Save
                            </button>
                        </div>
                    </form>
                </Card>
            </section>
        </main>
    );
}

export default Profile;