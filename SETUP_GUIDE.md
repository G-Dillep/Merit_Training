# Ticket System Setup Guide

## ✅ Fixed Issues

1. **CORS Enabled** - Backend now allows frontend to make requests
2. **Flask-CORS Added** - Added Flask-CORS to requirements.txt
3. **Error Handling Improved** - Better error messages in frontend
4. **Credentials Support** - API client now supports credentials for auth

## 🚀 Complete Setup Instructions

### Step 1: Backend Setup

1. Open PowerShell and navigate to the backend directory:
```powershell
cd "d:\Merit Training\Assignments\1-02-26\Restful-Api\ticket-system\backend"
```

2. Install all requirements:
```powershell
pip install -r requirements.txt
```

3. **Make sure you have the following environment variables set** (.env file in backend folder):
```
SECRET_KEY=your_secret_key
JWT_SECRET_KEY=your_jwt_secret
DB_SERVER=your_server_name
DB_NAME=your_database_name
```

4. Start the backend server:
```powershell
python run.py
```

You should see: `Running on http://127.0.0.1:5000`

### Step 2: Frontend Setup

1. Open a NEW PowerShell window and navigate to frontend:
```powershell
cd "d:\Merit Training\Assignments\1-02-26\Restful-Api\ticket-system\frontend"
```

2. Install dependencies:
```powershell
npm install
```

3. Start the React development server:
```powershell
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 3: Testing the Application

1. **Register a new user:**
   - Go to http://localhost:3000
   - Click "Register here"
   - Fill in: Name, Email, Password, and Role (Employee or Agent)
   - Click Register

2. **Login:**
   - Enter the email and password you just created
   - Click Login

3. **Test Employee Features:**
   - Create a new ticket with title, description, and priority
   - Edit the ticket (pencil icon)
   - Delete the ticket (trash icon)

4. **Test Agent Features:**
   - Login as an agent
   - View all tickets
   - Change ticket status using the dropdown
   - Delete tickets

### Step 4: Troubleshooting

**If you get "Cannot connect to backend" error:**
- Make sure backend is running on http://localhost:5000
- Check that CORS is enabled (should see it in backend logs)
- Make sure the backend has Flask-CORS installed

**If registration/login fails:**
- Check browser console (F12 → Console tab) for error messages
- Check backend terminal for API errors
- Make sure database is accessible with the .env credentials

**To see API calls in action:**
- Open browser DevTools (F12)
- Go to Network tab
- Try registering or logging in
- You should see API requests to http://localhost:5000/api/auth/register or /api/auth/login

### ✨ Key Features Now Working

✅ User Registration (Employee/Agent roles)
✅ User Login with JWT authentication
✅ Create Tickets (Employees)
✅ View Tickets (Employees see theirs, Agents see all)
✅ Edit Tickets (Employees)
✅ Update Ticket Status (Agents)
✅ Delete Tickets (Agents)
✅ Real-time refresh
✅ Responsive design

### 📁 Project Structure

```
ticket-system/
├── backend/
│   ├── app/
│   │   ├── __init__.py          (CORS enabled here)
│   │   ├── config.py
│   │   ├── extensions.py
│   │   ├── models/
│   │   └── routes/
│   ├── requirements.txt          (Flask-CORS added)
│   └── run.py
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── api.js            (Updated with error handling)
    │   ├── components/
    │   ├── pages/
    │   │   ├── Login.js          (Enhanced error messages)
    │   │   └── Register.js       (Enhanced error messages)
    │   └── App.js
    └── package.json
```

## 🔗 API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/tickets` - Create ticket (Employees)
- `GET /api/tickets` - Get tickets
- `PUT /api/tickets/{id}` - Update ticket (Employees)
- `PATCH /api/tickets/{id}/status` - Update status (Agents)
- `DELETE /api/tickets/{id}` - Delete ticket (Agents)

**All endpoints except /auth/register and /auth/login require JWT token in Authorization header**
