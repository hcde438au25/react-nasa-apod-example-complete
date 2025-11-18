// Import React library and the useState hook for managing component state.
import React, { useState } from 'react';
// Import Firebase authentication functions for user creation and sign-in.
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
// Import the initialized Firebase auth instance from your configuration file.
import { auth } from '../firebase/config';

// Define the Auth functional component.
const Auth = () => {
    // Create a state variable 'email' to hold the email input value, and a function 'setEmail' to update it.
    const [email, setEmail] = useState('');
    // Create a state variable 'password' to hold the password input value, and a function 'setPassword' to update it.
    const [password, setPassword] = useState('');
    // Create a state variable 'error' to hold any authentication error messages.
    const [error, setError] = useState('');

    // Define an asynchronous function to handle the user sign-up process.
    const handleSignUp = async (e) => {
        // Prevent the default form submission behavior, which reloads the page.
        e.preventDefault();
        // Start a try...catch block to handle potential errors from Firebase.
        try {
            // Attempt to create a new user with the provided email and password.
            await createUserWithEmailAndPassword(auth, email, password);
            // If an error occurs during sign-up...
        } catch (err) {
            // ...update the 'error' state with the error message.
            setError(err.message);
        }
    };

    // Define an asynchronous function to handle the user sign-in process.
    const handleSignIn = async (e) => {
        // Prevent the default form submission behavior.
        e.preventDefault();
        // Start a try...catch block to handle potential errors.
        try {
            // Attempt to sign in the user with the provided email and password.
            await signInWithEmailAndPassword(auth, email, password);
            // If an error occurs during sign-in...
        } catch (err) {
            // ...update the 'error' state with the error message.
            setError(err.message);
        }
    };

    // Return the JSX to be rendered for this component.
    return (
        // A container div for the authentication form.
        <div>
            {/* A heading for the form. */}
            <h2>Sign Up / Sign In</h2>
            {/* The form element containing inputs and buttons. */}
            <form>
                {/* Email input field. */}
                <input
                    // Specifies the input type for email validation.
                    type="email"
                    // Binds the input's value to the 'email' state variable.
                    value={email}
                    // Updates the 'email' state whenever the user types in the input.
                    onChange={(e) => setEmail(e.target.value)}
                    // Placeholder text displayed when the input is empty.
                    placeholder="Email"
                />
                {/* Password input field. */}
                <input
                    // Specifies the input type to mask the characters.
                    type="password"
                    // Binds the input's value to the 'password' state variable.
                    value={password}
                    // Updates the 'password' state whenever the user types in the input.
                    onChange={(e) => setPassword(e.target.value)}
                    // Placeholder text displayed when the input is empty.
                    placeholder="Password"
                />
                {/* A button to trigger the sign-up function. */}
                <button onClick={handleSignUp}>Sign Up</button>
                {/* A button to trigger the sign-in function. */}
                <button onClick={handleSignIn}>Sign In</button>
            </form>
            {/* Conditionally render this paragraph only if the 'error' state has a value. */}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

// Export the Auth component to make it available for use in other files.
export default Auth;
