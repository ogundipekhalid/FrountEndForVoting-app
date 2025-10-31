# Candidate Listing Pages

This folder contains improved candidate listing pages with modern UI design.

## Files Created

### 1. GetAllCandidates.html
A standalone full-page candidate listing with:
- Modern card-based layout
- Candidate images (using avatar placeholders)
- Detailed candidate information (Party, Position, Election, Vote Count)
- Vote buttons for each candidate
- Loading and empty states
- Success notifications
- Responsive design

**Usage**: Open this file directly in a browser or integrate it into your routing system.

### 2. GetAllCandidatesSimple.html
A component version that can be embedded into existing pages:
- All the features of the full page version
- Self-contained with inline styles and scripts
- Can be loaded via fetch/AJAX into any page

**Usage**: Load this into your polls.html or any other page using:
```javascript
fetch('components/Candidate/GetAllCandidatesSimple.html')
  .then(response => response.text())
  .then(html => {
    document.getElementById('targetContainer').innerHTML = html;
  });
```

### 3. styles/candidates.css
Dedicated stylesheet for the candidate pages with:
- Modern glassmorphism design
- Smooth animations and transitions
- Hover effects
- Responsive grid layout
- Notification styles

## Features

### Visual Design
- **Card Layout**: Each candidate is displayed in a modern card with hover effects
- **Avatar Images**: Uses UI Avatars API to generate placeholder images based on candidate names
- **Color Scheme**: Matches your existing green theme with gradients and transparency
- **Icons**: SVG icons for all information fields

### Candidate Information Displayed
- Name (prominent heading)
- Party affiliation
- Position they're running for
- Election title
- Current vote count (highlighted in green)
- Candidate ID (in monospace font)

### Interactive Elements
- **Load Button**: Fetches all candidates from the API
- **Vote Buttons**: Individual vote button for each candidate
- **Confirmation Dialog**: Asks for confirmation before voting
- **Success Notification**: Shows a toast notification after voting
- **Loading State**: Animated spinner while fetching data
- **Empty State**: Friendly message when no candidates are found

### Responsive Design
- Grid layout adapts to screen size
- Mobile-friendly with single column on small screens
- Touch-friendly buttons and spacing

## API Integration

The pages expect your API to return data in this format:

```json
{
  "status": true,
  "data": [
    {
      "candidateId": "string",
      "name": "string",
      "party": "string",
      "positionName": "string",
      "electionTitle": "string",
      "voteCount": number
    }
  ]
}
```

## Customization

### Change Avatar Images
Replace the avatar URL in the JavaScript:
```javascript
const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(candidate.name)}&size=200&background=22c55e&color=fff&bold=true`;
```

You can also use actual image URLs from your API if available:
```javascript
const avatarUrl = candidate.imageUrl || `fallback-url`;
```

### Implement Actual Voting
Replace the placeholder voting logic with your API call:
```javascript
function voteForCandidate(candidateId, candidateName) {
  if (confirm(`Are you sure you want to vote for ${candidateName}?`)) {
    fetch(`/api/Vote/cast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidateId: candidateId })
    })
    .then(response => response.json())
    .then(data => {
      if (data.status) {
        showVoteConfirmation(candidateName);
      }
    });
  }
}
```

### Adjust Colors
Modify the CSS variables or gradient colors to match your brand:
```css
background: linear-gradient(135deg, rgb(34, 197, 94), rgb(22, 163, 74));
```

## Integration with Existing Pages

To integrate into your polls.html:

1. Update `components/polls.html`:
```html
<div class="polls">
  <h2 class="polls-title">Available Polls</h2>
  <div id="candidatesContainer"></div>
</div>
```

2. Update `scripts/app.js` in the `renderPolls()` method:
```javascript
renderPolls() {
  fetch('components/Candidate/GetAllCandidatesSimple.html')
    .then(response => response.text())
    .then(html => {
      document.getElementById('candidatesContainer').innerHTML = html;
    });
}
```

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Uses CSS Grid and Flexbox
- Backdrop filter for glassmorphism effect
- SVG icons for scalability

## Notes

- The avatar images are generated using the UI Avatars API (free service)
- All animations use CSS transitions for smooth performance
- The notification system is lightweight and doesn't require external libraries
- The code is vanilla JavaScript - no framework dependencies