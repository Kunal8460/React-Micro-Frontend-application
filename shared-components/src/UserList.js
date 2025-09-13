import React, { useEffect, useState } from "react";

const UserList = ({ apiBaseUrl }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!apiBaseUrl) {
      console.error("API base URL is missing for UserList!");
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/users`);
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, [apiBaseUrl]);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
