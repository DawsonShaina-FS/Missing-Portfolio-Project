import Button from '../Components/Button';
import './Profile.css';
import Card from '../Components/Card';
import profileImage from '../assets/profile.jpg';

function Profile() {
    return (
        <div className="profile-page">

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
                <img src={profileImage} alt="Profile" />
                <h2>Shaina Dawson</h2>
                <p>Abc123@gmail.com</p>




            </Card>



        </div>
    );
}

export default Profile;