import React, { useState, useEffect } from "react";
import { ref, get } from "firebase/database";
import { database, auth } from "../firebase";
import "./Leaderboard.css";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersRef = ref(database, "users");
        const snapshot = await get(usersRef);

        if (snapshot.exists()) {
          const data = snapshot.val();
          const usersArray = Object.values(data);

          // Sort users by points in descending order
          const sortedUsers = usersArray.sort((a, b) => b.points - a.points);
          setUsers(sortedUsers);

          // Find logged-in user's rank
          if (auth.currentUser) {
            const rank = sortedUsers.findIndex(
              (u) => u.email === auth.currentUser.email
            );
            if (rank !== -1) setUserRank(rank + 1);
          }
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div>Loading leaderboard...</div>;
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-box">
        <h2>Leaderboard</h2>
        {userRank && (
          <div className="user-rank-box">
            <p>
              <strong>Your Rank:</strong> {userRank}
            </p>
          </div>
        )}
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Username</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.username}</td>
                <td>{user.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
