# DigLearners Admin Panel

Separate admin interface for the DigLearners platform.

## Overview

This is a standalone React application for administrators to manage the DigLearners platform. It is separate from the main frontend application but uses the same backend API.

## Features

- **User Management**: View, create, and manage all users
- **Content Management**: Manage lessons, courses, and educational content
- **Analytics**: Platform-wide analytics and insights
- **Reports**: Generate and view system reports
- **Settings**: Configure platform settings and preferences

## Getting Started

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation

```bash
cd admin
npm install
```

### Development

```bash
npm run dev
```

The admin panel will be available at `http://localhost:3001`

### Build for Production

```bash
npm run build
```

### Environment Variables

Create a `.env` file in the `admin` directory:

```
VITE_API_URL=http://localhost:5000/api
```

For production, set:
```
VITE_API_URL=https://diglearners.onrender.com/api
```

## Project Structure

```
admin/
├── src/
│   ├── components/      # Reusable components
│   │   ├── layout/     # Layout components (Sidebar, AppLayout)
│   │   └── icons/      # Icon components
│   ├── contexts/       # React contexts (AuthContext)
│   ├── pages/          # Admin pages
│   │   ├── AdminApp.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── UserManagement.jsx
│   │   ├── ContentManagement.jsx
│   │   ├── Analytics.jsx
│   │   ├── Settings.jsx
│   │   ├── Reports.jsx
│   │   └── Login.jsx
│   ├── services/       # API services
│   ├── lib/            # Utility libraries
│   ├── styles.css      # Global styles
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── index.html
├── vite.config.js
└── package.json
```

## Authentication

The admin panel requires admin role authentication. Users with the `admin` role can log in using their credentials.

## Backend API

The admin panel connects to the same backend API as the main frontend application. All admin endpoints are available at `/api/admin/*`.

## Deployment

The admin panel can be deployed separately from the main frontend. Update the `VITE_API_URL` environment variable to point to your production backend API.

