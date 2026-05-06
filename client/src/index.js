import React from "react";
// 1. Update the import to fetch from 'react-dom/client'
import { createRoot } from 'react-dom/client';

import App from "./App";

// 2. Select your root element
const container = document.getElementById('root');

// 3. Create a root and render the App
const root = createRoot(container);
root.render(<App />);