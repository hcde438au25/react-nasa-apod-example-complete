// src/App.jsx
import React, { useState, useEffect } from 'react'; // Import React and hooks for state and side-effects
import { Routes, Route, useNavigate } from 'react-router-dom'; // Import routing components and navigation hook
import { onAuthStateChanged } from 'firebase/auth'; // Import Firebase auth listener
import { auth } from './firebase/config'; // Import configured Firebase auth instance
import Navbar from './components/Navbar'; // Import Navbar component
import Home from './pages/Home'; // Import Home page component
import Profile from './pages/Profile'; // Import Profile page component
import Auth from './components/Auth'; // Import Auth (login/signup) component

function App() {
    const [user, setUser] = useState(null); // State to hold current authenticated user (null = no user)
    const navigate = useNavigate(); // Hook to imperatively navigate between routes

    useEffect(() => {
        // Subscribe to Firebase auth state changes; callback receives the current user or null
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser); // Update local state with the current user (or null)
            if (!currentUser) {
                // If there is no authenticated user, navigate to the root (e.g., Auth page)
                navigate('/');
            }
        });
        return () => unsubscribe(); // Cleanup: unsubscribe from auth listener when component unmounts or deps change
    }, [navigate]); // Re-run effect only if navigate function identity changes

    return (
        <div>
            <Navbar user={user} /> {/* Render Navbar and pass current user (may be null) */}
            <Routes>
                {/* Root route: if user exists render Home with user prop, otherwise render Auth */}
                <Route path="/" element={user ? <Home user={user} /> : <Auth />} />
                {/* Profile route: protected UI — show Profile when authenticated, otherwise show Auth */}
                <Route path="/profile" element={user ? <Profile user={user} /> : <Auth />} />
            </Routes>
        </div>
    );
}

export default App; // Export App as default export
