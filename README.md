# 📝 Todo App

A full-stack todo application with a Flask REST API backend and a modern vanilla JavaScript frontend.

![Todo App](https://img.shields.io/badge/Status-Complete-success)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 🌟 Features

### Backend
- ✅ RESTful API with Flask
- 🗄️ SQLite database with SQLAlchemy ORM
- 🔄 CORS enabled for cross-origin requests
- ✨ Input validation and error handling
- 📊 Automatic timestamp tracking
- 🏥 Health check endpoint

### Frontend
- 🎨 Modern, responsive UI design
- 📱 Mobile-first approach
- ⚡ Real-time updates
- 🔍 Filter by status (All, Active, Completed)
- ✏️ Inline editing with modal
- 🎯 Smooth animations and transitions
- ⌨️ Keyboard shortcuts support

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A modern web browser

### Installation

1. **Clone or download the repository**

2. **Set up the Backend**

```bash
# Navigate to backend directory
cd todo-app/backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server
python app.py
```

The backend will start on `http://localhost:5001`

3. **Set up the Frontend**

Open a new terminal:

```bash
# Navigate to frontend directory
cd todo-app/frontend

# Start a local server
python3 -m http.server 8000
```

The frontend will be available at `http://localhost:8000`

4. **Open your browser**

Visit `http://localhost:8000` and start managing your todos!

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Flask application and API routes
│   ├── models.py           # SQLAlchemy database models
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies
│   ├── README.md          # Backend documentation
│   └── instance/          # Created automatically
│       └── todos.db       # SQLite database
│
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── styles.css         # CSS styling
│   ├── app.js            # JavaScript logic
│   └── README.md         # Frontend documentation
│
├── .gitignore
└── README.md             # This file
```

## 🔌 API Endpoints

Base URL: `http://localhost:5001/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| GET | `/todos/<id>` | Get single todo |
| POST | `/todos` | Create new todo |
| PUT | `/todos/<id>` | Update todo |
| DELETE | `/todos/<id>` | Delete todo |
| GET | `/health` | Health check |

### Example API Usage

**Create a todo:**
```bash
curl -X POST http://localhost:5001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all todos:**
```bash
curl http://localhost:5001/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5001/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5001/api/todos/1
```

## 🎯 Usage Guide

### Adding a Todo
1. Enter a title in the input field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Managing Todos
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the edit (✏️) button to modify
- **Delete**: Click the delete (🗑️) button to remove

### Filtering
- **All**: View all todos
- **Active**: View incomplete todos only
- **Completed**: View completed todos only

## 🛠️ Development

### Backend Development

```bash
cd backend

# Activate virtual environment
source venv/bin/activate

# Run in debug mode (auto-reload on changes)
python app.py
```

### Frontend Development

The frontend uses vanilla JavaScript, so just edit the files and refresh your browser.

For auto-reload during development, consider using:
- VS Code Live Server extension
- Browser-sync
- Any other live reload tool

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:5001/api/health

# Create test todo
curl -X POST http://localhost:5001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Todo", "description": "Testing the API"}'
```

### Test Frontend

1. Open the application in your browser
2. Try creating, editing, and deleting todos
3. Test the filter functionality
4. Check responsive design on different screen sizes

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change port in backend/app.py
app.run(debug=True, host='0.0.0.0', port=5001)
```

**Database errors:**
```python
# Reset database
from app import app
from database import reset_db
reset_db(app)
```

### Frontend Issues

**CORS errors:**
- Ensure Flask-CORS is installed in backend
- Run frontend through a local server (not direct file access)

**API connection failed:**
- Verify backend is running on `http://localhost:5000`
- Check `API_BASE_URL` in `frontend/app.js`

## 🔒 Security Notes

This is a development setup. For production deployment:

### Backend
- Change the `SECRET_KEY` in `app.py`
- Use environment variables for configuration
- Configure CORS to allow only specific origins
- Add authentication and authorization
- Use a production WSGI server (e.g., Gunicorn)
- Use a production database (e.g., PostgreSQL)
- Enable HTTPS

### Frontend
- Minify and bundle assets
- Implement Content Security Policy
- Add input sanitization
- Use HTTPS for all API calls
- Implement rate limiting

## 📚 Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

## 🚀 Deployment

### Backend Deployment Options
- Heroku
- AWS Elastic Beanstalk
- Google Cloud Run
- DigitalOcean App Platform
- Railway

### Frontend Deployment Options
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for learning or production.

## 🎓 Learning Resources

This project demonstrates:
- RESTful API design
- Flask web framework
- SQLAlchemy ORM
- CORS handling
- Modern JavaScript (ES6+)
- Responsive CSS design
- DOM manipulation
- Async/await patterns
- Error handling
- User experience design

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Multiple todo lists/projects
- [ ] Due dates and reminders
- [ ] Tags and categories
- [ ] Search functionality
- [ ] Dark mode
- [ ] Drag and drop reordering
- [ ] Subtasks
- [ ] File attachments
- [ ] Collaboration features
- [ ] Mobile apps (React Native)
- [ ] Progressive Web App (PWA)

## 👨‍💻 Author

Made with ❤️ by Bob

## 🙏 Acknowledgments

- Flask documentation
- MDN Web Docs
- Modern CSS techniques
- REST API best practices

---

**Happy Todo-ing! 🎉**