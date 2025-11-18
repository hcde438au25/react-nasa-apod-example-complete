// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react'; // Import React and hooks for state and side-effects
import { collection, query, orderBy, getDocs } from 'firebase/firestore'; // Firestore functions to build and run queries
import { db } from '../firebase/config'; // Configured Firestore instance

const Profile = ({ user }) => {
    const [favorites, setFavorites] = useState([]); // State to hold fetched favorite items (array)
    const [loading, setLoading] = useState(true); // State to indicate loading status

    useEffect(() => {
        // Async function to fetch user's favorites from Firestore
        const fetchFavorites = async () => {
            if (user) { // Only fetch if a user is provided
                try {
                    // Reference to the user's favorites subcollection: /users/{uid}/favorites
                    const favoritesCol = collection(db, 'users', user.uid, 'favorites');
                    // Create a query ordering favorites by createdAt descending
                    const q = query(favoritesCol, orderBy('createdAt', 'desc'));
                    // Execute the query and get a snapshot
                    const querySnapshot = await getDocs(q);
                    // Map documents to plain objects including the document id
                    const userFavorites = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    // Update state with fetched favorites
                    setFavorites(userFavorites);
                } catch (error) {
                    // Log any errors encountered during fetch
                    console.error("Error fetching favorites: ", error);
                } finally {
                    // Clear loading flag regardless of success or error
                    setLoading(false);
                }
            } else {
                // If no user, ensure loading is false to avoid indefinite spinner
                setLoading(false);
            }
        };

        // Invoke the fetch function
        fetchFavorites();
        // Re-run effect whenever the `user` prop changes
    }, [user]);

    // While loading, render a simple loading message
    if (loading) return <p>Loading favorites...</p>;

    // Render the favorites list or a message when none exist
    return (
        <div>
            <h2>Your Favorite Images</h2>
            {favorites.length > 0 ? (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {favorites.map(fav => (
                        // Each favorite rendered with key, title, and image
                        <li key={fav.id} style={{ marginBottom: '20px' }}>
                            <p>{fav.title}</p>
                            <img src={fav.url} alt={fav.title} style={{ width: '200px' }} />
                        </li>
                    ))}
                </ul>
            ) : (
                // Shown when the user has no favorites
                <p>You have no favorite images yet.</p>
            )}
        </div>
    );
};

export default Profile; // Export the Profile component as default
