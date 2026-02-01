# Ticket System Frontend

A React-based frontend for the Ticket Management System. This application allows employees to create and manage tickets, and agents to view and update ticket statuses.

## Features

- **User Authentication**: Register and login with employee or agent roles
- **Ticket Management**: 
  - Create new tickets (employees)
  - View tickets (employees see their own, agents see all)
  - Edit tickets (employees)
  - Update ticket status (agents)
  - Delete tickets (agents)
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Refresh tickets to see latest changes

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Backend Requirements

Make sure the backend is running on `http://localhost:5000` before starting the frontend.

To run the backend:
```bash
cd backend
pip install -r requirements.txt
python run.py
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── api.js              # API calls to backend
│   ├── components/
│   │   ├── EditTicketModal.js  # Edit ticket modal
│   │   ├── Navigation.js       # Top navigation bar
│   │   ├── PrivateRoute.js     # Protected routes
│   │   ├── TicketCard.js       # Individual ticket display
│   │   └── TicketForm.js       # Create ticket form
│   ├── pages/
│   │   ├── Dashboard.js        # Main dashboard
│   │   ├── Login.js            # Login page
│   │   └── Register.js         # Registration page
│   ├── App.js                  # Main app component
│   └── index.js                # Entry point
├── package.json
└── README.md
```

## API Endpoints Used

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - Get all/user's tickets
- `PUT /api/tickets/<id>` - Update ticket
- `PATCH /api/tickets/<id>/status` - Update ticket status
- `DELETE /api/tickets/<id>` - Delete ticket

## Default Test Users

To test the application, you can register new users with different roles:
- **Employee Role**: Can create, edit, and delete their own tickets
- **Agent Role**: Can view all tickets and update their status

## Technologies Used

- React 18
- React Router v6
- Axios for API calls
- CSS for styling

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` directory.
