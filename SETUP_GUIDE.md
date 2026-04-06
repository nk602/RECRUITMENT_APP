# Recruitment Portal - Backend + Frontend Integration

## Project Structure

```
recruitment/
├── server/                 # Node.js/Express backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── config/            # Database configuration
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeding
│   ├── package.json
│   └── .env
└── src/                   # React frontend
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Setup Instructions

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB:**
   - Ensure MongoDB is running locally on port 27017, or
   - Update `MONGODB_URI` in `.env` file to your MongoDB connection string

4. **Seed the database:**
   ```bash
   npm run seed
   ```
   (This will insert sample job data)

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server will run on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to root directory:**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend dev server:**
   ```bash
   npm run dev
   ```
   App will run on: `http://localhost:5173` (or next available port)

## API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs (supports filtering)
  - Query params: `keyword`, `location`, `experience`, `type`
- `GET /api/jobs/:id` - Get single job by ID
- `POST /api/jobs` - Create a new job
- `PUT /api/jobs/:id` - Update a job
- `DELETE /api/jobs/:id` - Delete a job

### Health Check
- `GET /health` - Backend status

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/recruitment
PORT=5000
```

## Features

✅ Stylish Naukri Logo with animated dot  
✅ Enhanced Filter Section with gradient background  
✅ React frontend fetching from Node.js backend  
✅ MongoDB integration for persistent storage  
✅ API filtering support (keyword, location, experience)  
✅ Loading and error states  
✅ **Dynamic Job Posting Form** - Create jobs with a modal form  
✅ Real-time job listing updates after posting  
✅ Responsive design  

## Running Everything

**Terminal 1** (Backend):
```bash
cd server
npm install
npm run dev
```

**Terminal 2** (Frontend):
```bash
npm install
npm run dev
```

The frontend will automatically communicate with the backend at `http://localhost:5000`.
