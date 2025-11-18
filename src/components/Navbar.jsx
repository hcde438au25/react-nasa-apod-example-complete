import React from 'react';
import { Link } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

const Navbar = ({ user }) => {
    const handleSignOut = () => {
        signOut(auth);
    };

    return (
        <nav>
            <Link to="/">Home</Link>
            {user && <Link to="/profile" style={{ margin: '0 10px' }}>Profile</Link>}
            {user && <button onClick={handleSignOut}>Sign Out</button>}
        </nav>
    );
};

export default Navbar;