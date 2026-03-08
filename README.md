# LeaveFlow â€” Leave Management System

A full-stack leave management application where employees can apply for leave and employers can approve or reject requests.

## Tech Stack
- **Frontend:** Vue 3 + Vite + Tailwind CSS + Pinia
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Auth:** JWT (JSON Web Tokens)

## Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env    # Fill in MONGODB_URI and JWT_SECRET
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

### backend/.env
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/leave-management
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### frontend/.env
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Any | Current user |
| POST | /api/leaves | Employee | Apply for leave |
| GET | /api/leaves/my | Employee | My leaves |
| GET | /api/leaves | Employer | All leaves |
| PATCH | /api/leaves/:id/review | Employer | Approve/Reject |
