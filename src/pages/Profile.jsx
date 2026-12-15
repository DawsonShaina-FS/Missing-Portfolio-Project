import { useState } from 'react';
import { Link } from 'react-router-dom';

import Button from '../Components/Button';
import Card from '../Components/Card';
import cases from '../data/cases';

import './Profile.css';
import profileImage from '../assets/profile.jpg';

function Profile() {

    const [displayName, setDisplayName] = useState(
        localStorage.getItem('missing-display-name') || 'Shaina Dawson'
    );

    const [email, setEmail] = useState(
        localStorage.getItem('missing-email') || 'Abc123@gmail.com'
    );

    const [savedName, setSavedName] = useState(displayName);
    const [savedEmail, setSavedEmail] = useState(email);

    const [settingsMessage, setSettingsMessage] = useState('');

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

    // matches the saved case id's with their investifation data
    const savedInvestigations = cases.filter(
        (item) => savedCases.includes(item.id)
    );

    // remove saved investigations and updates Local Storage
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

    function editProfile() {
        document.getElementById('display-name').focus();
        setSettingsMessage('');
    }

    // retains updated profile information
    function saveSettings() {

        if (!displayName.trim() || !email.trim()) {
            setSettingsMessage('Please complete all required fields.');
            return;
        }

        if (!email.includes('@')) {
            setSettingsMessage('Please enter a valid email address.');
            return;
        }

        localStorage.setItem(
            'missing-display-name',
            displayName.trim()
        );

        localStorage.setItem(
            'missing-email',
            email.trim()
        );

        setSavedName(displayName.trim());
        setSavedEmail(email.trim());

        setSettingsMessage(
            'Your profile has been updated successfully.'
        );
    }

    return (
        <div className="container profile-page">

            <div className="profile-header">

                <div>
                    <h1>Welcome back, {savedName.split(' ')[0]}.</h1>
                    <p>Manage your profile and investigations.</p>
                </div>

                <Button
                    className="edit-profile-button"
                    onClick={editProfile}
                >
                    Edit Profile
                </Button>

            </div>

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
                            ⭐ Investigator Level: 20
                        </span>

                    </div>

                </div>

                <div className="profile-stat">
                    <h2>7</h2>
                    <p>Solved Cases</p>
                </div>

                <div className="profile-stat">
                    <h2>{savedInvestigations.length}</h2>
                    <p>Saved Investigations</p>
                </div>

                <div className="profile-stat">
                    <h2>3</h2>
                    <p>Achievements</p>
                </div>

            </Card>

            <section className="profile-grid">

                <Card className="saved-investigations">

                    <h2>Saved Investigations</h2>

                    {savedInvestigations.length === 0 && (
                        <p>
                            You have not saved any investigations yet.
                        </p>
                    )}

                    {savedInvestigations.map((item) => (

                        <div
                            key={item.id}
                            className="saved-case"
                        >

                            <h3>{item.title}</h3>

                            <p>Case #{item.id}</p>

                            <p>{item.status}</p>

                            <Link
                                to={`/case-details/${item.id}`}
                            >
                                View Case →
                            </Link>

                            <Button
                                className="remove-case-button"
                                onClick={() =>
                                    removeSavedCase(item.id)
                                }
                            >
                                Remove
                            </Button>

                        </div>

                    ))}

                    <Link to="/cases">
                        Browse Investigations →
                    </Link>

                </Card>

                <Card className="investigation-history">

                    <h2>Investigation History</h2>
                    <p>View your past activity.</p>

                    <div className="investigation-item">
                        <h3>The Last Call</h3>
                        <p>Started | Dec, 07, 2026</p>
                    </div>

                    <div className="investigation-item">
                        <h3>Sweetest Dream</h3>
                        <p>Completed | Oct, 15, 2026</p>
                    </div>

                    <div className="investigation-item">
                        <h3>The Final Countdown</h3>
                        <p>Completed | Aug, 12, 2026</p>
                    </div>

                </Card>

                <Card className="account-settings">

                    <h2>Account Settings</h2>
                    <p>Update your account information.</p>

                    <div className="settings-field">

                        <label htmlFor="display-name">
                            Display Name
                        </label>

                        <input
                            type="text"
                            id="display-name"
                            value={displayName}
                            onChange={(event) => {
                                setDisplayName(event.target.value);
                                setSettingsMessage('');
                            }}
                        />

                    </div>

                    <div className="settings-field">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setSettingsMessage('');
                            }}
                        />

                    </div>

                    <div className="settings-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            type="password"
                            id="password"
                            placeholder="Password updates unavailable"
                            disabled
                        />

                    </div>

                    <Button
                        className="save-settings-button"
                        onClick={saveSettings}
                    >
                        Save Changes
                    </Button>

                    {settingsMessage && (
                        <p>{settingsMessage}</p>
                    )}

                </Card>

            </section>

        </div>
    );
}

export default Profile;