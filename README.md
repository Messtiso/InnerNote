# InnerNote – Transparent Mood Insights from Everyday Journaling

[![CI](https://github.com/Messtiso/InnerNote/actions/workflows/ci.yml/badge.svg)](https://github.com/Messtiso/InnerNote/actions/workflows/ci.yml)

A full-stack web application designed to combine reflective journaling with transparent sentiment analysis.

InnerNote allows users to write journal entries, receive lightweight mood insights generated through Natural Language Processing, and review emotional trends over time in a simple and understandable way.

Unlike many mood-tracking systems that operate as “black boxes”, InnerNote focuses on transparency by exposing sentiment scores, detected keywords, and explanation panels directly to the user.

---

## Features

- Create and store reflective journal entries  
- Lightweight sentiment analysis using NLP  
- Automatic mood classification (positive, neutral, negative)  
- Transparent mood insights with detected keywords  
- Mood summary dashboard with reflective statistics  
- Persistent cloud-based storage using MongoDB Atlas  
- Delete journal entries dynamically  
- Responsive and minimal user interface  
- Real-time frontend updates using React state management  
- REST-style API communication between frontend and backend  

---

## Screenshot (Homepage)

![Homepage](images/homepage.png)

---

## Screenshot (Mood Summary Dashboard)

![Mood Summary](images/dashboard.png)

---

## Screenshot (Positive Mood Analysis)

![Positive Entry](images/positiveEntry.png)

---

## Screenshot (Negative Mood Analysis)

![Negative Entry](images/negativeEntry.png)

---

## Technologies Used

- React  
- Vite  
- Node.js  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- JavaScript  
- HTML & CSS  
- Git & GitHub  

---

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Messtiso/InnerNote.git
```

### 2. Navigate into the project folder

```bash
cd InnerNote
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Install backend dependencies

```bash
cd ../backend
npm install
```

### 5. Configure environment variables

```bash
cp backend/.env.example backend/.env       # then add your MongoDB Atlas connection string
cp frontend/.env.example frontend/.env     # optional: change the API URL
```

| Variable | Where | Purpose |
|---|---|---|
| `MONGO_URI` | backend | MongoDB Atlas connection string (required) |
| `PORT` | backend | API port (default `5000`) |
| `CLIENT_ORIGIN` | backend | Optional: restrict CORS to your frontend's URL |
| `VITE_API_URL` | frontend | Backend URL (default `http://localhost:5000`) |

### 6. Start the backend server

```bash
cd backend
npm start          # or: npm run dev   (restarts on file changes)
```

### 7. Start the frontend development server

Open a second terminal:

```bash
cd frontend
npm run dev
```

---

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/analyse` | Analyse and save an entry. Body: `{ "journalText": "..." }` (1–10,000 characters) |
| `GET` | `/api/entries` | List all entries, newest first |
| `DELETE` | `/api/entries/:id` | Delete an entry |

Invalid input returns `400`, a missing entry `404`, and database errors `500`, each with a JSON `message`.

---

## Testing

The backend has unit tests for the sentiment analysis and integration tests for every API route, using Node's built-in test runner and Supertest. The database layer is stubbed, so no MongoDB connection is needed:

```bash
cd backend
npm test
```

GitHub Actions runs the backend tests and the frontend lint and build on every push and pull request.

---

## Project Structure

```
InnerNote/
├── backend/
│   ├── app.js              # Express app and routes
│   ├── server.js           # Connects to MongoDB and starts the server
│   ├── analysis.js         # Sentiment analysis (mood, score, keywords)
│   ├── models/
│   │   └── JournalEntry.js # Mongoose schema
│   └── tests/              # node:test + Supertest
└── frontend/
    └── src/
        └── App.jsx         # React UI
```

---

## Example Workflow

1. Write a reflective journal entry  
2. Submit the entry for analysis  
3. Receive a mood classification and sentiment score  
4. Review detected keywords and explanation panels  
5. Track emotional trends through the dashboard  
6. Retrieve or delete previous entries dynamically  

---

## Future Improvements

- User authentication and personal accounts  
- Advanced mood trend visualisations  
- More sophisticated NLP models  
- Mobile-first optimisation  
- Migrate to TypeScript  
- Personalised reflective prompts  
- Enhanced privacy and encryption features  
- Search and filtering functionalities   

---

## Project Purpose

This project was developed as a final-year Computing project focused on:
- Full-stack web development  
- Transparent AI-assisted systems  
- Natural Language Processing  
- Explainable sentiment analysis  
- User-centred interface design  

The goal of InnerNote was not to create a clinical mental health platform, but rather to explore how lightweight and understandable mood-analysis functionality could be integrated into a reflective journaling application.

---

## Licence

[MIT](LICENSE)
