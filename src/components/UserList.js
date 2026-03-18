import React from "react";
import UserCard from "./UserCard";
import "../styles/UserList.css";

function UserList({ users, openUserId, onToggleUser }) {
    if (users.length === 0) {
        return <p className="empty-state">No users found.</p>;
    }

    return (
    <div className="user-list">
        {users.map((user) => (
        <UserCard
            key={user.id}
            user={user}
            isOpen={openUserId === user.id}
            onToggle={() => onToggleUser(user.id)}
        />
        ))}
    </div>
    );
}

export default UserList;