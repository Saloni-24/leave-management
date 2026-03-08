# LeaveFlow - Leave Management System

A full stack web application built for managing employee leave requests. Employees can apply for leaves and employers can approve or reject them. 

## Live Demo

- **Frontend:** https://leave-management-eta-five.vercel.app
- **Backend API:** https://leave-management-api-10a1.onrender.com
- **GitHub:** https://github.com/Saloni-24/leave-management

## What I Used

**Frontend**
- Vue 3
- Vite
- Tailwind CSS
- Pinia (for state management)
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT for authentication
- bcrypt for password hashing

## Features

- JWT based authentication (login/register)
- Two roles - Employee and Employer
- Role based access control (employees can't access employer pages and vice versa)
- Employees can apply for leave with type, dates and reason
- Employers can see all leave requests and approve or reject them
- Input validation on both frontend and backend
- Responsive design (works on mobile too)

## How to Run Locally

**1. Clone the repo**
```
git clone https://github.com/Saloni-24/leave-management.git
cd leave-management
```

**2. Setup Backend**
```
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Then run:
```
npm run dev
```

**3. Setup Frontend**

Open a new terminal:
```
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

Then run:
```
npm run dev
```

Frontend will be running at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Any | Get current user |
| POST | /api/leaves | Employee | Apply for leave |
| GET | /api/leaves/my | Employee | Get my leaves |
| GET | /api/leaves | Employer | Get all leaves |
| PATCH | /api/leaves/:id/review | Employer | Approve or reject |

## Folder Structure

```
leave-management/
├── backend/
│   ├── server.js
│   ├── .env
│   └── src/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       └── routes/
└── frontend/
    ├── index.html
    └── src/
        ├── views/
        ├── components/
        ├── store/
        ├── router/
        └── api/
```

## How to Use

1. Go to the live link and click **Create one** to register
2. Select your role as **Employee** or **Employer**
3. If you register as Employee you can apply for leave from the dashboard
4. If you register as Employer you can see all leave requests and approve or reject them

## Note

The backend is hosted on Render's free tier so it may take around 30-60 seconds to wake up on the first request if it has been inactive for a while. This is normal.
