# Cheap Insta

A simple Instagram-like social media application built with React and Express.js.

## Tech Stack

**Frontend:**
- React 19
- Vite
- React Router
- Axios

**Backend:**
- Node.js / Express.js
- MongoDB with Mongoose
- ImageKit for image hosting
- Multer for file uploads
- CORS for cross-origin requests

## Project Structure

```
Backend/
├── server.js           # Main server entry point
├── package.json
└── src/
    ├── app.js          # Express app configuration
    ├── db/
    │   └── db.js       # MongoDB connection
    ├── models/
    │   └── post.model.js
    └── services/
        └── storage.service.js

Frontend/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx
    ├── App.css
    ├── pages/
    │   ├── Feed.jsx
    │   └── CreatePost.jsx
    └── assets/
```

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally or MongoDB Atlas connection string
- ImageKit account (for image hosting)

### Backend Setup

1. Navigate to Backend folder:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the Backend folder with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   Server runs on `http://localhost:3000`

### Frontend Setup

1. Navigate to Frontend folder:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your API endpoint (if needed):
   ```
   VITE_API_URL=http://localhost:3000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## How to Use

1. **Start Backend:** Run `npm start` from the Backend folder
2. **Start Frontend:** Run `npm run dev` from the Frontend folder
3. Open your browser and go to `http://localhost:5173`
4. Create posts using the Create Post page
5. View all posts on the Feed page

## Available Scripts

**Backend:**
- `npm start` - Start the server

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Features

- Create and share posts
- View feed of all posts
- Image upload support
- User-friendly interface

---

Happy coding! 🚀
