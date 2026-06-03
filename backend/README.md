# Todo App - Flask Backend

A RESTful API backend for a todo application built with Flask and SQLAlchemy.

## Features

- RESTful API endpoints for CRUD operations
- SQLite database for data persistence
- CORS enabled for frontend communication
- Input validation and error handling
- Automatic timestamp tracking

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

## Installation

1. Navigate to the backend directory:
```bash
cd todo-app/backend
```

2. Create a virtual environment:
```bash
python3 -m venv venv
```

3. Activate the virtual environment:
- On macOS/Linux:
```bash
source venv/bin/activate
```
- On Windows:
```bash
venv\Scripts\activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Application

1. Make sure your virtual environment is activated

2. Run the Flask application:
```bash
python app.py
```

The server will start on `http://localhost:5001`

## API Endpoints

### Base URL: `http://localhost:5001/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get single todo | None |
| POST | `/todos` | Create new todo | `{title, description?}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` |
| DELETE | `/todos/<id>` | Delete todo | None |
| GET | `/health` | Health check | None |

### Example Requests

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

## Database

The application uses SQLite with the following schema:

**Table: todos**
- `id` (INTEGER, PRIMARY KEY)
- `title` (VARCHAR(200), NOT NULL)
- `description` (TEXT, NULLABLE)
- `completed` (BOOLEAN, DEFAULT FALSE)
- `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

The database file (`todos.db`) is automatically created in the `instance` directory when you first run the application.

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy models
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
├── README.md          # This file
└── instance/          # Created automatically
    └── todos.db       # SQLite database
```

## Development

To reset the database:
```python
from app import app
from database import reset_db

reset_db(app)
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Security Notes

This is a development setup. For production:
- Change the `SECRET_KEY` in `app.py`
- Configure CORS to allow only specific origins
- Use environment variables for configuration
- Add authentication and authorization
- Use a production WSGI server (e.g., Gunicorn)
- Use a production database (e.g., PostgreSQL)

## License

MIT