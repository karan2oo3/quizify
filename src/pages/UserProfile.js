import React, { useEffect, useState } from "react";
import { auth, database } from "../firebase";
import { ref, onValue } from "firebase/database";
import { useNavigate } from "react-router-dom";
import "./UserProfile.css";

function UserProfile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true); // Track loading state
  const navigate = useNavigate();

  useEffect(() => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      navigate("/login"); // Redirect if not logged in
      return;
    }

    const userRef = ref(database, `users/${userId}`);
    
    // Listen for real-time updates
    const unsubscribe = onValue(
      userRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setUserData(snapshot.val());
        } else {
          setUserData(null);
        }
        setLoading(false); // Data has been loaded
      },
      (error) => {
        console.error("Error fetching user data:", error);
        setLoading(false); // Stop loading even if an error occurs
      }
    );

    return () => unsubscribe(); // Clean up listener on unmount
  }, [navigate]);

  if (loading) {
    return <div className="loading">Loading user profile...</div>;
  }

  if (!userData) {
    return <div className="error">Unable to load user data. Please try again.</div>;
  }

  return (
    <div className="user-profile-container">
      <h2>User Profile</h2>
      <div className="profile-info">
        <p><strong>Username:</strong> {userData.username}</p>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Points:</strong> {userData.points}</p>
        <p><strong>Level:</strong> {userData.level}</p>
      </div>
    </div>
  );
}

export default UserProfile;
