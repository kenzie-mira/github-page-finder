# DevFinder - GitHub User Search App

A fully responsive web application that utilizes the GitHub REST API to search for users and display their profile data in real-time. Built with vanilla JavaScript, this tool features a custom "Dark Mode" UI and robust error handling.

Live Demo: https://github-page-finder.vercel.app/


## Features
- Real-time API Fetching: Instantly retrieves user data (Avatar, Bio, Repos, Followers) using async/await.
- Search Validation: Prevents empty queries and handles "404 Not Found" errors gracefully.
- Defensive Coding: Handles missing data (e.g., if a user has no location, it displays "Not Available" instead of null).
- Responsive Design: Fully optimized for mobile devices (CSS Media Queries) and desktop screens.
- Dark Mode UI: Designed with a modern, high-contrast dark color scheme for better readability.

## Technologies Used
- Core: HTML5, CSS3, Vanilla JavaScript (ES6+)
- API: GitHub User API
- Version Control: Git & GitHub

## How It Works
1. User Input: The user types a GitHub username (e.g., octocat) into the search bar.
2. Validation: The app checks if the input is empty before sending a request.
3. API Call: A fetch() request is sent to the GitHub API.
4. Data Rendering:
   - If the user exists, the DOM is updated dynamically with the JSON response.
   - If the user does not exist, an alert notifies the user.
5. Date Formatting: Timestamps are converted from ISO format to readable text using the JavaScript Date object.

## How to Run Locally
If you want to view this project on your machine:

1. Clone the repository (or download the files):
   git clone https://github.com/your-username/devfinder.git

2. Open the project:
   Navigate to the project folder.

3. Launch:
   Open index.html in any web browser (Chrome, Firefox, etc.).

## What I Learned
Building this project helped me master:
- Asynchronous JavaScript: Understanding Promises
- DOM Manipulation: How to select HTML elements and update their content and attributes dynamically.
- CSS Flexbox: Managing layouts for complex cards.
- Mobile Responsiveness: Using Media Queries to ensure the layout breaks down correctly on smaller screens.

---

Author: Miracle Codes/ Kenzie Mira
