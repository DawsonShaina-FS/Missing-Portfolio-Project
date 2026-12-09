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
                    <p>Manage your profile, investigations, and preferences.</p>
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



        </div>
    );
}

export default Profile;