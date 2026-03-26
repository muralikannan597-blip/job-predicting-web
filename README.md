# Job Predicting Web

Repo: https://github.com/muralikannan597-blip/job-predicting-web

## Overview

This is a full-stack job prediction web application with a React frontend and Python FastAPI backend. It uses machine learning to predict job roles based on user input.

## Features

- User authentication (login/register)
- Job prediction based on degree, specialization, and skills
- Interactive dashboard with charts and predictions
- ML model trained on job dataset

## Tech Stack

- **Frontend**: React, Vite, CSS
- **Backend**: Python, FastAPI, MongoDB
- **Database**: MongoDB
- **ML**: Random Forest Classifier

## Quick Start

1. **Install MongoDB**: Make sure MongoDB is installed and running locally on `mongodb://localhost:27017`

2. Clone the repository:
   ```bash
   git clone https://github.com/muralikannan597-blip/job-predicting-web.git
   cd final-job-prediction--main
   ```

3. Set up the backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   ```

4. Set up the frontend (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open http://localhost:5173 in your browser

## Project Structure

```
final-job-prediction--main/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── auth/
│   ├── database/
│   ├── ml/
│   ├── models/
│   ├── routes/
│   └── dataset/
└── frontend/
    ├── src/
    ├── public/
    └── package.json
```

## API Endpoints

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /predict` - Job prediction

## Contributing

Feel free to fork and contribute!
