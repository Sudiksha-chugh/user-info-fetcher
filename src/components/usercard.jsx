import React from 'react';
const usercard = ({ user }) => {
    if(!user)return null;
    return(
        <div className="user-card">
            <img src={user.avatar_url} alt="Avatar" className="avatar"/>
            <h2>{user.name || user.login}</h2>
            <p>{user.bio}</p>
            <div className="stats">
                <p>Followers:{user.followers}</p>
                <p>Following:{user.following}</p>
                <p>Public Repos:{user.public_repos}</p>
            </div>
        <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="profile-link">
            View Profile
        </a>
        </div>
    );  
};
export default usercard;
import './usercard.css'; // Assuming you have a CSS file for styling