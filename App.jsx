import React from 'react';
import './index.css';

function ProfileCard() {
  return (
    <div className="card">
      <img
        src="https://i.pravatar.cc/150?img=12"
        alt="Profile"
        className="profile-img"
      />
      <h2>Preeti Hooda</h2>
      <p>Web Developer | Psychology Student</p>
      <button>Connect</button>
    </div>
  );
}

export default ProfileCard;
