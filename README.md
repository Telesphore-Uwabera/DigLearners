# DigLearners Platform

A comprehensive digital literacy platform designed specifically for Rwandan primary schools, implementing offline-first architecture with gamification and multilingual support.

## 🌐 Live Deployments

- **Frontend (Netlify)**: [https://diglearner.netlify.app/](https://diglearner.netlify.app/)
- **Admin Panel (Netlify)**: [https://diglearneradmin.netlify.app/](https://diglearneradmin.netlify.app/)
- **Backend API (Render)**: [https://diglearners-backend.onrender.com/api](https://diglearners-backend.onrender.com/api)

## 🎯 Project Overview

DigLearners is a web-based platform that enhances foundational digital literacy in Rwandan primary schools through:

- **Gamification System**: Points, badges, levels, and leaderboards to motivate learning
- **Multilingual Support**: English and Kinyarwanda language options
- **Role-Based Access**: Interfaces for Learners, Teachers, and Admins
- **Child-Friendly Design**: Large touch targets, high contrast, and accessibility features
- **Research Analytics**: Comprehensive data collection for educational research
- **Offline-First Architecture**: PWA capabilities for offline learning

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Telesphore-Uwabera/DigLearners.git
   cd DigLearners
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```
   
   Or install separately:
   ```bash
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   cd admin && npm install && cd ..
   ```

3. **Set up environment variables**
   
   **Backend** (`backend/.env`):
   ```env
   NODE_ENV=development
   PORT=5000
   JWT_SECRET=your-secret-key
   DB_DIALECT=postgres
   DB_SSL=true
   DATABASE_URL=your-database-url
   CORS_ORIGIN=http://localhost:3000,http://localhost:3001
   ```
   
   **Frontend** (`frontend/.env`):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   
   **Admin** (`admin/.env`):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start development servers**
   ```bash
   npm run dev:backend   # Backend on port 5000
   npm run dev:frontend  # Frontend on port 3000
   npm run dev:admin     # Admin panel on port 3001
   ```

### Production Users

- **Admin**: `telesphore91073@gmail.com` / `91073@Tecy`
- **Teacher**: `uwaberatelesphore@gmail.com` / `91073@Tecy`
- **Student**: `t.uwabera@alustudent.com` / `91073@Tecy`

### Database Management

```bash
cd backend
npm run seed:users        # Add users only (safe, no data loss)
npm run cleanup:users     # Clean up users (keep only specified users)
```

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing for SPA navigation
- **Context API**: State management for authentication and themes
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **PWA**: Progressive Web App capabilities for offline functionality

### Admin Panel
- **Separate React Application**: Standalone admin interface on port 3001
- **Admin-Only Access**: Requires `admin` role authentication
- **Same Backend API**: Connects to the same backend as main frontend

### Backend
- **Node.js**: JavaScript runtime for server-side development
- **Express.js**: Web framework for RESTful API development
- **PostgreSQL (Production)**: Production database on Render
- **SQLite (Development)**: Local development database
- **Sequelize ORM**: Database modeling and query management
- **JWT**: JSON Web Tokens for secure authentication
- **bcrypt**: Password hashing and security

### Development Tools
- **ESLint**: Code linting and style enforcement
- **Prettier**: Code formatting
- **Git**: Version control system
- **npm**: Package management

## 📁 Project Architecture

### Backend Structure
```
backend/
├── api/                 # API routes
│   ├── auth.js         # Authentication endpoints
│   ├── content.js      # Content management
│   ├── learning.js     # Learning activities
│   ├── teacher.js      # Teacher-specific endpoints
│   ├── admin.js        # Admin endpoints
│   └── gamified.js     # Gamified content management
├── models/             # Database models
│   ├── User.js         # User model
│   ├── LearningClass.js # Class model
│   ├── Lesson.js       # Lesson model
│   ├── Progress.js     # Progress tracking
│   ├── Badge.js        # Gamification badges
│   └── ...
├── middleware/         # Authentication & authorization
├── services/           # Business logic
├── seeders/            # Database seeders
└── scripts/            # Utility scripts
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/     # Reusable components
│   │   ├── common/     # Shared components
│   │   ├── forms/      # Form components
│   │   └── layout/     # Layout components
│   ├── pages/          # Role-based pages
│   │   ├── teacher/    # Teacher interface
│   │   ├── learner/    # Student interface
│   │   ├── auth/       # Authentication pages
│   │   └── public/      # Public pages
│   ├── contexts/       # React contexts
│   ├── services/       # API services
│   ├── hooks/          # Custom hooks
│   └── utils/          # Utility functions
```

### Admin Panel Structure
```
admin/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Admin pages
│   │   ├── AdminDashboard.jsx
│   │   ├── UserManagement.jsx
│   │   ├── ContentManagement.jsx
│   │   ├── Analytics.jsx
│   │   └── Settings.jsx
│   ├── services/       # API services
│   └── contexts/       # React contexts
```

## 🎮 Key Features

### Gamification System
- **Levels**: Explorer → Adventurer → Pathfinder → Innovator → Mastermind → Digital Guru
- **Badge Categories**: Achievement, Milestone, Special, Weekly, Monthly
- **Points System**: Lesson completion (10-50), perfect scores (+25), daily streaks (+5), badges (10-100)

### Multilingual Support
- **English (en)**: Primary language
- **Kinyarwanda (rw)**: Local language support
- Full translation coverage for UI, content, and messages

### Role-Based Access Control

#### Learner Interface
- Age group selection for personalized content
- Grade-specific gamified games and activities
- Interactive puzzle games and learning modules
- Progress tracking with points and badges
- Achievement collection and rewards system

#### Teacher Interface
- Class management and student oversight
- Student registration and profile management
- Lesson assignment and progress monitoring
- Gamified content creation and management
- Interactive puzzle and assignment creation
- Analytics and reporting tools
- Grade-based content targeting

#### Admin Interface (Standalone Panel)
- **Dashboard**: Overview of platform statistics
- **User Management**: View, create, and manage all users
- **Content Management**: Manage lessons and educational content
- **Analytics**: Platform-wide analytics and insights
- **Reports**: Generate and view system reports
- **Settings**: Configure platform settings

### PWA Features
- Service Worker for caching
- IndexedDB for local storage
- Background sync for data synchronization
- Offline lesson access
- Progress tracking offline
- Mobile optimization with responsive design

## 📊 Database Schema

### Core Entities
- **User**: Users with roles (Admin, Teacher, Learner, Parent)
- **LearningClass**: Classes managed by teachers
- **Lesson**: Educational content modules
- **Progress**: User progress tracking
- **Badge**: Gamification achievements
- **UserBadge**: User-badge relationships
- **GamifiedContent**: Grade and age-specific gamified learning content

### Relationships
- User ↔ LearningClass (Teacher-Class)
- User ↔ Progress (User-Progress)
- Lesson ↔ Progress (Lesson-Progress)
- User ↔ Badge (Many-to-Many via UserBadge)
- LearningClass ↔ Lesson (Many-to-Many via ClassLesson)

## 🚀 Deployment

### Quick Deployment Guide

#### 1. Backend on Render (with PostgreSQL)

**Using Blueprint (Recommended):**
1. Go to [Render Dashboard](https://dashboard.render.com)
2. New → Blueprint
3. Connect GitHub repo: `Telesphore-Uwabera/DigLearners`
4. Render will auto-detect `render.yaml`
5. Click "Apply" to create database and backend service

**Manual Setup:**
1. Create PostgreSQL Database:
   - New → PostgreSQL
   - Name: `diglearners-db`
   - Save connection details

2. Deploy Backend:
   - New → Web Service
   - Connect GitHub repo
   - Root Directory: `backend`
   - Build: `npm ci`
   - Start: `npm start`
   - Link PostgreSQL database
   - Add environment variables (see below)
   - Deploy!

3. Get Backend URL: `https://diglearners-backend.onrender.com`

#### 2. Frontend on Netlify

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. New site → Import from GitHub
3. Select repo: `Telesphore-Uwabera/DigLearners`
4. Settings (auto-detected from `frontend/netlify.toml`):
   - Base directory: `frontend`
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
5. Add environment variable:
   - `VITE_API_URL` = `https://diglearners-backend.onrender.com/api`
6. Deploy!

#### 3. Admin Panel on Netlify

1. In Netlify, create another site
2. Same repo, but:
   - Base directory: `admin`
   - Build command: `npm install && npm run build`
   - Publish directory: `dist` (auto-detected from `admin/netlify.toml`)
3. Same environment variable:
   - `VITE_API_URL` = `https://diglearners-backend.onrender.com/api`
4. Deploy!

### Environment Variables Reference

| Service | Variable | Description | Example |
|---------|----------|-------------|---------|
| Backend | `NODE_ENV` | Environment | `production` |
| Backend | `PORT` | Server port | `10000` |
| Backend | `DATABASE_URL` | PostgreSQL connection | `postgresql://...` |
| Backend | `DB_DIALECT` | Database type | `postgres` |
| Backend | `DB_SSL` | SSL required | `true` |
| Backend | `JWT_SECRET` | JWT secret key | `your-secret-key` |
| Backend | `CORS_ORIGIN` | Allowed origins | `https://diglearner.netlify.app,https://diglearneradmin.netlify.app` |
| Backend | `FRONTEND_URL` | Frontend URL | `https://diglearner.netlify.app` |
| Frontend | `VITE_API_URL` | Backend API URL | `https://diglearners-backend.onrender.com/api` |
| Admin | `VITE_API_URL` | Backend API URL | `https://diglearners-backend.onrender.com/api` |

See `backend/.env.example` for complete examples.

### Deployment Checklist

- [ ] Backend deployed and health check passing
- [ ] Database seeded with initial data
- [ ] Frontend deployed and accessible
- [ ] Admin panel deployed and accessible
- [ ] CORS configured correctly
- [ ] Environment variables set in all services
- [ ] SSL certificates active (automatic on Netlify/Render)
- [ ] Test all login flows
- [ ] Test API endpoints
- [ ] Monitor error logs

### Cost Information

**Free Tier:**
- Render PostgreSQL: 90 days free, then $7/month
- Render Web Service: Free with cold starts
- Netlify: Free (100GB bandwidth/month, 300 build minutes/month)

**Paid Tier (Recommended for Production):**
- PostgreSQL: $7/month (persistent)
- Web Service: $7/month (always-on, no cold starts)
- Total: ~$14/month for better performance and reliability

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Content Management
- `GET /api/content/lessons` - Get all lessons
- `GET /api/content/lessons/:id` - Get lesson by ID
- `POST /api/content/lessons` - Create lesson (Teacher/Admin)
- `PUT /api/content/lessons/:id` - Update lesson (Teacher/Admin)

### Gamified Content
- `GET /api/gamified/my-content` - Get user's grade-specific content
- `GET /api/gamified/age-group/:ageGroup` - Get content by age group
- `GET /api/gamified/grade/:grade` - Get content by grade
- `POST /api/gamified/create` - Create gamified content (Teacher/Admin)

### Teacher Management
- `GET /api/teacher/dashboard` - Get teacher dashboard data
- `POST /api/teacher/register-student` - Register new student (generates code)
- `GET /api/teacher/my-students` - Get all students for the teacher
- `PUT /api/teacher/students/:id` - Update student profile
- `GET /api/teacher/assignments` - Get assignments
- `POST /api/teacher/assignments` - Create assignment

### Admin Endpoints
- `GET /api/admin/dashboard` - Get admin dashboard data
- `GET /api/admin/users` - Get all users with filtering
- `GET /api/admin/analytics` - Get platform analytics
- `GET /api/admin/settings` - Get system settings

### Learning Activities
- `GET /api/learning/lessons` - Get available lessons
- `POST /api/learning/lessons/:id/progress` - Record progress
- `GET /api/learning/progress` - Get user progress
- `GET /api/learning/badges` - Get user badges

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server
npm test            # Run tests
npm run lint        # Lint code
```

### Frontend Development
```bash
cd frontend
npm run dev         # Start development server
npm run build       # Build for production
npm test           # Run tests
npm run lint       # Lint code
```

### Admin Panel Development
```bash
cd admin
npm run dev         # Start development server
npm run build       # Build for production
```

## 📖 Additional Resources

### Video Demo
- [Project Video](https://vimeo.com/1134723660/6fd0f52163)

### Project Status
**Status: Production Ready!**

All core features are implemented and working:
- ✅ Database and models
- ✅ Authentication system
- ✅ API endpoints
- ✅ Frontend UI
- ✅ Admin panel
- ✅ Role-based dashboards
- ✅ Multilingual support
- ✅ PWA functionality
- ✅ Gamification system
- ✅ Real-time analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📧 Support

For support and questions:
- Email: support@diglearners.rw
- GitHub Issues: [Create an issue](https://github.com/Telesphore-Uwabera/DigLearners/issues)

## 🙏 Acknowledgments

- Rwandan Ministry of Education
- Primary school teachers and students who provided valuable feedback
- Digital literacy research community
- Open source contributors and the React/Node.js communities
- Educational technology researchers focusing on gamification
- Accessibility advocates for inclusive design principles

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**DigLearners Platform** - Empowering digital literacy in Rwandan primary schools through innovative technology and research-driven design.
