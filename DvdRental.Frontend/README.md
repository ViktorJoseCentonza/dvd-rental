# DVD Rental Frontend

## Stack

- React
- Vite
- React Router
- Context API
- Fetch API

## Requirements

- Node.js 18+ (includes npm)

## Setup and Run

1. Navigate to the frontend folder:

```bash
cd DvdRental.Frontend
```

2. Install the dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

## Backend

The frontend expects the ASP.NET Web API to be running on:

```
http://localhost:5228
```

Make sure the backend is running before starting the frontend.

## Implemented Features

- DVD catalog management
- Customer management
- Rental creation
- DVD return handling
- Rental history
- Search and filtering
- Backend validation error handling

## Notes

- The frontend communicates exclusively with the ASP.NET Web API.
- Business rules and validation are handled by the backend.
- API validation errors are displayed directly in the UI.
- Global state is managed using the React Context API.