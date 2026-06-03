# Todo App - Frontend

A modern, responsive frontend for the todo application built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ Clean and modern UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Beautiful gradient theme with smooth animations
- ✅ Real-time todo management (Create, Read, Update, Delete)
- 🔍 Filter todos by status (All, Active, Completed)
- ⚡ Fast and lightweight (no framework dependencies)
- 🎯 Intuitive user experience
- ⌨️ Keyboard shortcuts support
- 📊 Live todo statistics

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Backend API running on `http://localhost:5001`

## Installation

No installation required! This is a static frontend application.

## Running the Application

### Option 1: Using Python's Built-in Server (Recommended)

1. Navigate to the frontend directory:
```bash
cd todo-app/frontend
```

2. Start a local server:
```bash
# Python 3
python3 -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000
```

3. Open your browser and visit:
```
http://localhost:8000
```

### Option 2: Using Node.js http-server

1. Install http-server globally (if not already installed):
```bash
npm install -g http-server
```

2. Navigate to the frontend directory and start the server:
```bash
cd todo-app/frontend
http-server -p 8000
```

3. Open your browser and visit:
```
http://localhost:8000
```

### Option 3: Using VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 4: Direct File Access

Simply open `index.html` directly in your browser. However, this may cause CORS issues with the API.

## Usage

### Adding a Todo

1. Enter a title in the "What needs to be done?" field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Completing a Todo

Click the circular checkbox next to a todo to mark it as complete/incomplete.

### Editing a Todo

1. Click the edit (✏️) button on a todo
2. Modify the title and/or description in the modal
3. Click "Save Changes"

### Deleting a Todo

1. Click the delete (🗑️) button on a todo
2. Confirm the deletion in the dialog

### Filtering Todos

Use the filter buttons to view:
- **All**: Show all todos
- **Active**: Show only incomplete todos
- **Completed**: Show only completed todos

### Keyboard Shortcuts

- **Escape**: Close the edit modal

## Project Structure

```
frontend/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── app.js             # JavaScript logic and API integration
└── README.md          # This file
```

## Configuration

The API base URL is configured in `app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

If your backend is running on a different host or port, update this constant.

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support
- IE11: ❌ Not supported (uses modern JavaScript features)

## Features in Detail

### Responsive Design

The application adapts to different screen sizes:
- **Desktop**: Full layout with side-by-side controls
- **Tablet**: Adjusted spacing and button sizes
- **Mobile**: Stacked layout for optimal touch interaction

### Visual Feedback

- Smooth animations for adding/removing todos
- Hover effects on interactive elements
- Loading spinner during API calls
- Error messages for failed operations
- Success animations for completed actions

### Data Persistence

All data is stored in the backend SQLite database. The frontend:
- Fetches todos on page load
- Updates the UI in real-time after each operation
- Handles errors gracefully with user-friendly messages

### Accessibility

- Semantic HTML structure
- Proper form labels
- Keyboard navigation support
- Focus indicators
- ARIA attributes where appropriate

## Troubleshooting

### "Failed to load todos" Error

**Problem**: The frontend cannot connect to the backend API.

**Solutions**:
1. Ensure the backend server is running on `http://localhost:5000`
2. Check the browser console for CORS errors
3. Verify the API_BASE_URL in `app.js` matches your backend URL

### CORS Issues

**Problem**: Browser blocks API requests due to CORS policy.

**Solutions**:
1. Ensure Flask-CORS is installed in the backend
2. Run the frontend through a local server (not direct file access)
3. Check that CORS is properly configured in `backend/app.py`

### Todos Not Updating

**Problem**: Changes don't appear in the UI.

**Solutions**:
1. Check the browser console for JavaScript errors
2. Verify the backend API is responding correctly
3. Try refreshing the page
4. Clear browser cache

## Development

### Making Changes

1. Edit the HTML structure in `index.html`
2. Modify styles in `styles.css`
3. Update functionality in `app.js`
4. Refresh the browser to see changes

### CSS Variables

The design uses CSS custom properties for easy theming:

```css
:root {
    --primary-color: #6366f1;
    --primary-hover: #4f46e5;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more variables */
}
```

Modify these in `styles.css` to customize the color scheme.

## Performance

- Minimal dependencies (vanilla JavaScript)
- Optimized CSS with efficient selectors
- Lazy loading of todos
- Debounced API calls where appropriate
- Small bundle size (~30KB total)

## Security Notes

This is a development setup. For production:

- Use HTTPS for all API calls
- Implement proper authentication
- Add input sanitization
- Enable Content Security Policy (CSP)
- Minify and bundle assets
- Add rate limiting on API calls

## Future Enhancements

Potential features to add:

- [ ] Drag and drop to reorder todos
- [ ] Due dates and reminders
- [ ] Categories/tags for todos
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Offline support with Service Workers
- [ ] Export/import todos
- [ ] Bulk operations (delete all completed, etc.)
- [ ] Priority levels
- [ ] Subtasks

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

---

Made with ❤️ by Bob