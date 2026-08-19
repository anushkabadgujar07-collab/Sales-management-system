# Product Sales and Purchase Management System

A Python Flask-based Product Sales and Purchase Management System developed during a Python Web Development internship.

## Technologies

- Python
- Flask
- Flask-CORS
- HTML
- CSS
- JavaScript
- Browser Local Storage

## Project Structure

```text
Sales-Management-System/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── backend/
│   ├── app.py
│   └── requirements.txt
└── Project-Report/
    └── Anushka_Report.pdf
```

## Features

- Add sales records
- Add purchase records
- Display sales and purchase records in tables
- Validate sale and purchase input
- Store frontend records using browser Local Storage
- Flask REST endpoints for sales and purchase records

## Run the Flask Backend

```bash
cd backend
python -m pip install -r requirements.txt
python app.py
```

The Flask server runs in debug mode.

## Run the Frontend

Open `frontend/index.html` in a browser or use VS Code Live Server.

## Important Note

The report contains a frontend implementation that stores records in Local Storage and a separate Flask backend exposing REST endpoints. The report's frontend code does not currently make fetch/AJAX calls to those Flask endpoints, so the two parts are not fully connected in the supplied source.
