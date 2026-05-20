# **App Name**: Sheet Portfolio API

## Core Features:

- Public API Endpoint Generation: Automatically deploy a public GET endpoint from Google Apps Script, making portfolio project data accessible via URL.
- Google Sheet Data Integration: Seamlessly connect to a specified 'projects' Google Sheet to fetch raw portfolio data.
- Dynamic JSON Data Transformation: Convert spreadsheet rows into a standard JSON array of objects, automatically parsing special fields like 'tools' into arrays and handling nested JSON strings for 'process_json' and 'technicalSpecs_json'.
- Boolean Type Coercion: Ensure 'isFeatured' fields maintain their boolean data type when transformed from string values in the spreadsheet.
- CORS Policy Configuration: Set appropriate CORS headers (Access-Control-Allow-Origin: *) to allow cross-origin requests, ensuring the API is callable from any frontend domain.
- Robust Error Handling: Implement a try...catch block to return structured JSON error messages with a 500 status code in case of script execution failures.

## Style Guidelines:

- Primary color: Muted deep blue (#456682) to convey professionalism and reliability, serving as the main hue for headings and interactive elements in any hypothetical API documentation or status page.
- Background color: A very dark, desaturated grey-blue (#1C1E21) providing a sophisticated and tech-focused backdrop for improved readability of data and code snippets.
- Accent color: A vibrant light cyan (#6CCBDE) used sparingly to highlight key information, successful status indicators, or active navigation states, ensuring good contrast against the dark background.
- Headline and body font: 'Inter' (sans-serif) for a modern, objective, and highly readable appearance, ideal for presenting structured data and API documentation.
- Code font: 'Source Code Pro' (monospace) for displaying JSON response examples and code snippets with excellent legibility.
- A clean, structured, and data-centric layout, possibly using a clear two-column design for API reference (navigation/endpoints on one side, detailed response/request information on the other), prioritizing readability and ease of information access.
- Utilize minimalist line icons that clearly represent API concepts such as data fetching, connections, success/error states, and expansion toggles for enhanced navigation without visual clutter.
- Subtle and quick animations, such as smooth fades or slides for content transitions and loading indicators, to enhance the user experience without being distracting, especially when interacting with API response data.