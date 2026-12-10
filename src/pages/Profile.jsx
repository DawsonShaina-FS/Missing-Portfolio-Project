import Button from '../Components/Button';
import './Profile.css';
import Card from '../Components/Card';
import profileImage from '../assets/profile.jpg';

function Profile() {
    return (
        <div className="container profile-page">

            <div className="profile-header">
                <div>
                    <h1>Welcome back, Shaina.</h1>
                    <p>Manage your profile and investigations.</p>
                </div>

                <Button className="edit-profile-button">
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
                        <h2>Shaina Dawson</h2>
                        <p>Abc123@gmail.com</p>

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
                    <h2>12</h2>
                    <p>Investigations</p>
                </div>

                <div className="profile-stat">
                    <h2>3</h2>
                    <p>Achievements</p>
                </div>

            </Card>

            <section className="profile-grid">

                <Card className="saved-investigations">
                    <h2>Saved Investigations</h2>

                    <div className="saved-case">
                        <h3>The Disappearance</h3>
                        <p>Case #0145</p>
                    </div>

                    <div className="saved-case">
                        <h3>The Last Call</h3>
                        <p>Case #4381</p>
                    </div>

                    <div className="saved-case">
                        <h3>The Silent Witness</h3>
                        <p>Case #2377</p>
                    </div>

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
                            defaultValue="Shaina Dawson"
                        />
                    </div>

                    <div className="settings-field">
                        <label htmlFor="email">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            defaultValue="Abc123@gmail.com"
                        />
                    </div>

                    <div className="settings-field">
                        <label htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter new password"
                        />
                    </div>

                    <Button className="save-settings-button">
                        Save Changes
                    </Button>

                </Card>

            </section>

        </div>
    );
}

export default Profile;