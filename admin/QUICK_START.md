# Admin Panel Quick Start Guide

## Installation

1. **Install dependencies:**
   ```bash
   cd admin
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the `admin` directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
   
   For production:
   ```
   VITE_API_URL=https://diglearners.onrender.com/api
   ```

## Running the Admin Panel

### Development Mode
```bash
npm run dev
```
The admin panel will be available at `http://localhost:3001`

### From Root Directory
```bash
# From project root
npm run dev:admin
```

## Admin Login

1. Navigate to `http://localhost:3001`
2. You'll be redirected to the login page
3. Use admin credentials:
   - Email: Your admin email (e.g., `admin@diglearners.com`)
   - Password: Your admin password

**Note:** Only users with the `admin` role can access the admin panel.

## Features

- **Dashboard**: Overview of platform statistics
- **User Management**: View, create, and manage all users
- **Content Management**: Manage lessons and educational content
- **Analytics**: Platform-wide analytics and insights
- **Reports**: Generate and view system reports
- **Settings**: Configure platform settings

## Backend Connection

The admin panel connects to the same backend API as the main frontend:
- Development: `http://localhost:5000/api`
- Production: `https://diglearners.onrender.com/api`

Make sure the backend is running before starting the admin panel.

## Troubleshooting

### Cannot connect to backend
- Verify the backend is running on port 5000
- Check `VITE_API_URL` in `.env` file
- Check browser console for CORS errors

### Login fails
- Verify you're using admin credentials
- Check that the user has `admin` role in the database
- Check backend logs for authentication errors

### Icons not showing
- All required icons are included in `src/components/icons/Icon.jsx`
- If an icon is missing, add it to the Icon component

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

