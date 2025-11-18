// src/firebase/config.js
import { initializeApp } from "firebase/app"; // Import function to initialize the Firebase app
import { getAuth } from "firebase/auth"; // Import Firebase Authentication module
import { getFirestore } from "firebase/firestore"; // Import Cloud Firestore module

// IMPORTANT: Replace with your web app's Firebase configuration
// Your web app's Firebase configuration object
const firebaseConfig = {

};

const app = initializeApp(firebaseConfig); // Initialize Firebase app with the config
export const auth = getAuth(app); // Create and export the Auth instance for sign-in/out
export const db = getFirestore(app); // Create and export the Firestore instance for DB operations