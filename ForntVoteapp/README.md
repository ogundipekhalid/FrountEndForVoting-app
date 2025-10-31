# VoteSecure - Facial Recognition Voting Platform

A modern, secure voting platform with facial recognition authentication, built using vanilla JavaScript, HTML, and CSS following the Single Responsibility Principle (SRP).

## Features

- **Facial Recognition Authentication**: Secure biometric authentication for voting
- **Real-time Countdown Timers**: Live countdown for active voting sessions
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Theme**: Modern dark interface with green accents
- **Floating Animations**: Beautiful 2D cube animations in the background
- **Modular Architecture**: Separated into individual components following SRP

## Project Structure

```
ForntVoteapp/
├── index.html              # Main entry point
├── components/             # HTML components
│   ├── sidebar.html        # Navigation sidebar
│   ├── homepage.html       # Homepage content
│   ├── profile.html        # User profile page
│   ├── polls.html          # Available polls page
│   ├── results.html        # Voting results page
│   └── settings.html       # Settings page
├── styles/                 # CSS stylesheets
│   ├── main.css           # Main stylesheet with imports
│   ├── sidebar.css        # Sidebar styles
│   ├── homepage.css       # Homepage styles
│   ├── profile.css        # Profile page styles
│   ├── polls.css          # Polls page styles
│   ├── results.css        # Results page styles
│   └── settings.css       # Settings page styles
└── scripts/
    └── app.js             # Main application logic
```

## How to Use

1. **Open the Application**: Open `index.html` in your web browser
2. **Navigation**: Use the sidebar to navigate between different pages:
   - **Homepage**: View active voting sessions and authentication
   - **Profile**: View user information and statistics
   - **Polls**: Browse available voting opportunities
   - **Results**: View voting results and analytics
   - **Settings**: Configure voting preferences

3. **Authentication**: Click "Start Facial Recognition" to authenticate and access voting features

## Technical Details

### Single Responsibility Principle Implementation

Each component has its own responsibility:
- **HTML Components**: Pure content structure
- **CSS Files**: Component-specific styling
- **JavaScript**: Application logic and state management

### Key Features

- **Dynamic Content Loading**: Components are loaded dynamically using `fetch()`
- **State Management**: Centralized state in the `VoteSecureApp` class
- **Real-time Updates**: Countdown timers update every second
- **Mobile Responsive**: Sidebar collapses on mobile with hamburger menu
- **CSS Animations**: Smooth transitions and floating cube animations

### Browser Compatibility

- Modern browsers with ES6+ support
- CSS Grid and Flexbox support required
- Backdrop-filter support for blur effects

## Development

To modify the application:

1. **Add New Pages**: Create new HTML components in `components/`
2. **Add Styles**: Create corresponding CSS files in `styles/`
3. **Update Navigation**: Add new routes in `scripts/app.js`
4. **Import Styles**: Add `@import` statements in `styles/main.css`

## File Linking

The application uses proper file linking:
- **CSS**: `<link rel="stylesheet" href="styles/main.css">`
- **JavaScript**: `<script src="scripts/app.js"></script>`

All component styles are imported through the main CSS file, ensuring proper loading order and avoiding conflicts. 