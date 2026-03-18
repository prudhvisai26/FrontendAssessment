import React from "react";
import "../styles/UserCard.css";

function UserCard({ user, isOpen, onToggle }) {
    return (
        <article className="user-card">
        <div className="user-card-header">
            <div>
            <button className="user-name-button" onClick={onToggle}>
                {user.name}
            </button>
            <p className="user-email">{user.email}</p>
            </div>

            <button className="details-toggle-button" onClick={onToggle}>
            {isOpen ? "Hide Details" : "View Details"}
            </button>
        </div>

        {isOpen && (
            <div className="user-details">
            <p>
                <span>Phone:</span> {user.phone}
            </p>
            <p>
                <span>Website:</span> {user.website}
            </p>
            <p>
                <span>Company:</span> {user.company?.name}
            </p>
            <p>
                <span>Address:</span> {user.address?.street}, {user.address?.suite},{" "}
                {user.address?.city}, {user.address?.zipcode}
            </p>
            </div>
        )}
        </article>
    );
    }

export default UserCard;