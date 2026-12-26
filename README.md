# Nexa – Login Page

A responsive login application built using React, Node.js and Express. This project demonstrates frontend form validation, backend API integration, mock authentication and dashboard navigation.

## Features

- Responsive login page
- Email and password validation
- Password show/hide functionality
- Axios API integration
- Express backend authentication
- Success and error messages
- Dashboard redirection after successful login

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS3
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- CORS

## Project Structure

```text
login-page/
├── backend/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Login.jsx
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kbanupriya7/nexa-login-page.git
cd nexa-login-page
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Demo Login Credentials

- **Email:** admin@nexa.com
- **Password:** admin123

## Validation

- Empty field validation
- Email format validation
- Minimum password length of 6 characters
- Invalid login credential handling
- Successful login redirects to the dashboard

## Note

This project uses mock authentication with static credentials. It is developed for learning purposes and is not intended for production authentication.

## Author

**Banupriya**

GitHub: https://github.com/kbanupriya7