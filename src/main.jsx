// Import React core library (JSX support)
    import React from 'react';

    // Import ReactDOM createRoot API for mounting the app into the DOM
    import ReactDOM from 'react-dom/client';

    // Import BrowserRouter to enable client-side routing in the app
    import { BrowserRouter } from 'react-router-dom';

    // Import the root App component
    import App from './App';

    // Import global CSS styles
    import './index.css';

    // Create a React root from the DOM element with id 'root' and render the app tree into it
    ReactDOM.createRoot(document.getElementById('root')).render(
        // Enable StrictMode to highlight potential problems during development
        <React.StrictMode>
            {/* Provide routing context to the app */}
            <BrowserRouter>
                {/* Render the root App component */}
                <App />
            </BrowserRouter>
        </React.StrictMode>
    );