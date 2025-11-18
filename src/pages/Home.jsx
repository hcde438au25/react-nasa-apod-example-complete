// Import React library and hooks for state management and side-effects.
import React, { useState, useEffect } from 'react';
// Import Firestore functions for creating documents and generating a server timestamp.
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// Import the initialized Firestore database instance from your configuration file.
import { db } from '../firebase/config';
// Import a custom component used to display the APOD image.
import APODImage from '../components/APODImage';

// Define the Home functional component, which receives a 'user' object as a prop.
const Home = ({ user }) => {
    // Create a state variable 'apodData' to store the data from the NASA API.
    const [apodData, setApodData] = useState(null);
    // Create a state variable 'loading' to track the data fetching status.
    const [loading, setLoading] = useState(true);
    // Create a state variable 'error' to hold any error messages.
    const [error, setError] = useState(null);

    // Use the useEffect hook to fetch data when the component mounts.
    useEffect(() => {
        // Define an asynchronous function to get data from the NASA APOD API.
        const fetchAPOD = async () => {
            // Use a try...catch...finally block to handle the API request lifecycle.
            try {
                // Make a GET request to the NASA APOD API endpoint with a demo key.
                const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
                // If the HTTP response is not successful, throw an error.
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                // Parse the JSON body from the successful response.
                const data = await response.json();
                // Update the 'apodData' state with the fetched data.
                setApodData(data);
                // If any error occurs in the 'try' block...
            } catch (err) {
                // ...update the 'error' state with the error message.
                setError(err.message);
                // The 'finally' block executes after the try/catch, regardless of the outcome.
            } finally {
                // Set loading to false because the fetch attempt is complete.
                setLoading(false);
            }
        };

        // Call the function to initiate the data fetch.
        fetchAPOD();
        // The empty dependency array `[]` ensures this effect runs only once after the initial render.
    }, []);

    // Define an asynchronous function to handle adding an APOD image to the user's favorites.
    const handleFavorite = async () => {
        // Proceed only if both 'apodData' and the 'user' object are available.
        if (apodData && user) {
            // Use a try...catch block to handle potential errors with Firestore.
            try {
                // Create a Firestore document reference for the favorite item.
                // The path is 'users/{userId}/favorites/{imageDate}'.
                const favoriteRef = doc(db, 'users', user.uid, 'favorites', apodData.date);
                // Create or overwrite the document at the specified reference with new data.
                await setDoc(favoriteRef, {
                    // Store the title of the APOD.
                    title: apodData.title,
                    // Store the URL of the APOD image or video.
                    url: apodData.url,
                    // Add a server-side timestamp to record when it was favorited.
                    createdAt: serverTimestamp(),
                });
                // Notify the user of the successful operation.
                alert('Favorited!');
                // If an error occurs while writing to Firestore...
            } catch (err) {
                // ...log the full error to the console for debugging purposes.
                console.error("Error favoriting image: ", err);
                // ...and show a generic error message to the user.
                alert('Failed to favorite image.');
            }
        }
    };

    // If the 'loading' state is true, render a loading message.
    if (loading) return <p>Loading...</p>;
    // If the 'error' state has a value, render an error message.
    if (error) return <p>Error: {error}</p>;

    // If loading is complete and there are no errors, render the main component UI.
    return (
        // A container div for the home page content.
        <div>
            {/* The main heading for the page. */}
            <h1>NASA Astronomy Picture of the Day</h1>
            {/* Conditionally render the content only after 'apodData' has been populated. */}
            {apodData && (
                // Use a React Fragment to group elements without adding an extra DOM node.
                <>
                    {/* Render the APODImage component, passing the fetched data as a prop. */}
                    <APODImage data={apodData} />
                    {/* A button that calls the 'handleFavorite' function when clicked. */}
                    <button onClick={handleFavorite}>Favorite</button>
                </>
            )}
        </div>
    );
};

// Export the Home component to make it available for use in other files.
export default Home;
