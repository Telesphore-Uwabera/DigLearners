// Home Page Component - Kid-Friendly Design
import React from 'react'
import { Link } from 'react-router-dom'
import PublicFooter from '../../components/layout/PublicFooter'
import Icon from '../../components/icons/Icon'

const Home = () => {
  return (
    <div className="home-page">
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Icon name="achievement" size={24} />
            <span>MADE BY TEACHERS</span>
          </div>
          <img 
            src="/diglearner.png" 
            alt="DigLearners" 
            className="hero-logo"
          />
          <p className="hero-subtitle">Fun Digital Learning for Kids!</p>
          <p className="hero-description">
            Learn digital skills through exciting games, puzzles, and activities! Perfect for young learners with colorful lessons and fun challenges.
          </p>
          <div className="hero-actions">
            <Link to="/enroll" className="btn btn-primary btn-teacher-signup" style={{ cursor: 'pointer' }}>
              Teacher, Sign Up for Free
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="cartoon-characters">
            <div className="cartoon-boy">
              <div className="boy-face">😊</div>
              <div className="boy-body">👦</div>
            </div>
            <div className="cartoon-girl">
              <div className="girl-face">😊</div>
              <div className="girl-body">👧</div>
            </div>
            <div className="floating-icons">
              <div className="floating-star">⭐</div>
              <div className="floating-heart">💖</div>
              <div className="floating-book">📚</div>
              <div className="floating-computer">💻</div>
            </div>
          </div>
        </div>
      </header>

      <section className="features-section">
        <div className="container">
          <h2>Why Kids Love DigLearners! 🌟</h2>
          <div className="features-grid">
            <div className="feature-card feature-card-1">
              <div className="feature-icon">🎮</div>
              <h3>Fun Games & Puzzles</h3>
              <p>Learn while playing exciting games, solving puzzles, and completing fun activities!</p>
            </div>
            <div className="feature-card feature-card-2">
              <div className="feature-icon">🏆</div>
              <h3>Earn Badges & Stars</h3>
              <p>Get cool badges and stars when you complete lessons and do great work!</p>
            </div>
            <div className="feature-card feature-card-3">
              <div className="feature-icon">🌍</div>
              <h3>Easy to Use</h3>
              <p>Simple and intuitive interface designed specifically for young learners!</p>
            </div>
            <div className="feature-card feature-card-4">
              <div className="feature-icon">👨‍👩‍👧‍👦</div>
              <h3>Family Fun</h3>
              <p>Your parents can see how well you're doing and celebrate your achievements!</p>
            </div>
            <div className="feature-card feature-card-5">
              <div className="feature-icon">📱</div>
              <h3>Works Everywhere</h3>
              <p>Learn at home, at school, or anywhere - even without internet!</p>
            </div>
            <div className="feature-card feature-card-6">
              <div className="feature-icon">🎨</div>
              <h3>Colorful & Fun</h3>
              <p>Beautiful colors and fun characters make learning exciting and enjoyable!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-badge">
            <Icon name="star" size={20} />
            <span>JOIN THE FUN!</span>
          </div>
          <h2>Ready to Start Your Digital Adventure? 🚀</h2>
          <p>Join thousands of kids already having fun while learning digital skills!</p>
          <div className="cta-actions">
            <Link to="/login?type=student" className="btn btn-student btn-large" style={{ cursor: 'pointer' }}>
              <span className="login-icon">👨‍🎓</span>
              Student Login
            </Link>
          </div>
          <div className="parent-note">
            <p>👨‍🏫 <strong>For Teachers:</strong> Register your students to help them get started with digital learning!</p>
          </div>
        </div>
      </section>

      <PublicFooter />

      <style dangerouslySetInnerHTML={{
        __html: `
          /* Kid-Friendly Color Palette */
          :root {
            --primary-color: #FF677D;      /* Vibrant Pink */
            --secondary-color: #F8B400;    /* Golden Yellow */
            --third-color: #B9FBC0;        /* Soft Mint Green */
            --accent-pink: #FFB3BA;        /* Light Pink */
            --accent-mauve: #D4A5A5;       /* Muted Rose */
            --text-dark: #2D3748;
            --text-light: #4A5568;
          }

          .home-page {
            min-height: 100vh;
            background: linear-gradient(135deg, #FFB3BA, #B9FBC0);
            font-family: 'Comic Sans MS', cursive, sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            overflow-x: hidden;
          }


          /* Hero Section with Kid-Friendly Design */
          .hero-section {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 4rem 2rem;
            display: flex;
            align-items: center;
            min-height: 80vh;
            position: relative;
            overflow: hidden;
          }

          .hero-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="40" r="1.5" fill="rgba(255,255,255,0.1)"/><circle cx="40" cy="80" r="1" fill="rgba(255,255,255,0.1)"/></svg>');
            animation: float 6s ease-in-out infinite;
          }

          .hero-badge {
            background: rgba(255, 255, 255, 0.2);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
            font-weight: bold;
            backdrop-filter: blur(10px);
          }

          .hero-content {
            flex: 1;
            max-width: 600px;
            position: relative;
            z-index: 2;
          }

          .hero-content h1 {
            font-size: 4rem;
            font-weight: bold;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            animation: bounce 2s ease-in-out infinite;
          }

          .hero-logo {
            height: 80px;
            width: auto;
            max-width: 400px;
            object-fit: contain;
            display: block;
            margin: 0 auto 1rem;
            animation: bounce 2s ease-in-out infinite;
          }

          .hero-subtitle {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            font-weight: 600;
          }

          .hero-description {
            font-size: 1.2rem;
            line-height: 1.6;
            margin-bottom: 2rem;
            opacity: 0.95;
          }

          .hero-actions {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            align-items: center;
          }

          .login-buttons {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }

          .btn-student.btn-large {
            min-width: 200px;
          }

          .btn {
            padding: 1rem 2rem;
            border-radius: 25px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            display: inline-block;
            font-size: 1.1rem;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            cursor: pointer;
            position: relative;
            z-index: 10;
            -webkit-tap-highlight-color: transparent;
            touch-action: manipulation;
            min-height: 44px;
            min-width: 44px;
          }

          .btn-primary {
            background: var(--third-color);
            color: var(--text-dark);
            border: 3px solid white;
          }

          .btn-primary:hover {
            background: white;
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 6px 20px rgba(0,0,0,0.3);
          }

          .btn-teacher-signup {
            background: #1E3A8A;
            color: white;
            border: none;
            padding: 1rem 2.5rem;
            font-size: 1.1rem;
            border-radius: 30px;
          }

          .btn-teacher-signup:hover {
            background: #1E40AF;
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 25px rgba(30, 58, 138, 0.4);
          }

          .btn-secondary {
            background: transparent;
            color: white;
            border: 3px solid white;
          }

          .btn-secondary:hover {
            background: white;
            color: var(--primary-color);
            transform: translateY(-3px) scale(1.05);
          }

          .btn-student {
            background: linear-gradient(135deg, #4F46E5, #7C3AED);
            color: white;
            border: 3px solid white;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            min-width: 160px;
            justify-content: center;
          }

          .btn-student:hover {
            background: linear-gradient(135deg, #3730A3, #5B21B6);
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 25px rgba(79, 70, 229, 0.4);
          }

          .btn-teacher {
            background: linear-gradient(135deg, #059669, #047857);
            color: white;
            border: 3px solid white;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            min-width: 160px;
            justify-content: center;
          }

          .btn-teacher:hover {
            background: linear-gradient(135deg, #047857, #065F46);
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 25px rgba(5, 150, 105, 0.4);
          }

          .login-icon {
            font-size: 1.2rem;
          }

          .btn-large {
            padding: 1.5rem 3rem;
            font-size: 1.3rem;
            border-radius: 30px;
          }

          /* Cartoon Characters */
          .hero-image {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            z-index: 2;
          }

          .cartoon-characters {
            position: relative;
            width: 400px;
            height: 400px;
          }

          .cartoon-boy, .cartoon-girl {
            position: absolute;
            font-size: 4rem;
            animation: bounce 2s ease-in-out infinite;
          }

          .cartoon-boy {
            top: 20%;
            left: 20%;
            animation-delay: 0s;
          }

          .cartoon-girl {
            top: 20%;
            right: 20%;
            animation-delay: 0.5s;
          }

          .floating-icons {
            position: absolute;
            width: 100%;
            height: 100%;
          }

          .floating-star, .floating-heart, .floating-book, .floating-computer {
            position: absolute;
            font-size: 2rem;
            animation: float 3s ease-in-out infinite;
          }

          .floating-star {
            top: 10%;
            right: 10%;
            animation-delay: 0s;
          }

          .floating-heart {
            bottom: 30%;
            left: 10%;
            animation-delay: 1s;
          }

          .floating-book {
            bottom: 10%;
            right: 30%;
            animation-delay: 2s;
          }

          .floating-computer {
            top: 50%;
            left: 5%;
            animation-delay: 1.5s;
          }

          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-20px); }
            60% { transform: translateY(-10px); }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }

          /* Features Section */
          .features-section {
            padding: 4rem 2rem;
            background: linear-gradient(135deg, #B9FBC0, #FFB3BA);
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .features-section h2 {
            text-align: center;
            font-size: 3rem;
            color: var(--text-dark);
            margin-bottom: 3rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
          }

          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }

          .feature-card {
            background: white;
            padding: 2rem;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.1);
            text-align: center;
            transition: all 0.3s ease;
            border: 3px solid transparent;
            position: relative;
            overflow: hidden;
          }

          .feature-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color), var(--third-color));
          }

          .feature-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 15px 35px rgba(0,0,0,0.2);
          }

          .feature-card-1:hover { border-color: var(--primary-color); }
          .feature-card-2:hover { border-color: var(--secondary-color); }
          .feature-card-3:hover { border-color: var(--third-color); }
          .feature-card-4:hover { border-color: var(--accent-pink); }
          .feature-card-5:hover { border-color: var(--accent-mauve); }
          .feature-card-6:hover { border-color: var(--primary-color); }

          .feature-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            animation: wiggle 2s ease-in-out infinite;
          }

          .feature-card h3 {
            color: var(--text-dark);
            font-size: 1.5rem;
            margin-bottom: 1rem;
            font-weight: bold;
          }

          .feature-card p {
            color: var(--text-light);
            line-height: 1.6;
            font-size: 1.1rem;
          }

          @keyframes wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(5deg); }
            75% { transform: rotate(-5deg); }
          }

          /* CTA Section */
          .cta-section {
            background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
            color: white;
            padding: 4rem 2rem;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .cta-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="90" cy="20" r="1.5" fill="rgba(255,255,255,0.1)"/><circle cx="20" cy="90" r="1" fill="rgba(255,255,255,0.1)"/></svg>');
            animation: float 8s ease-in-out infinite;
          }

          .cta-badge {
            background: rgba(255, 255, 255, 0.2);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
            font-weight: bold;
            backdrop-filter: blur(10px);
          }

          .cta-section h2 {
            font-size: 3rem;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            position: relative;
            z-index: 2;
          }

          .cta-section p {
            font-size: 1.3rem;
            margin-bottom: 2rem;
            opacity: 0.95;
            position: relative;
            z-index: 2;
          }

          .cta-actions {
            display: flex;
            justify-content: center;
            margin-bottom: 2rem;
            position: relative;
            z-index: 2;
          }

          .parent-note {
            background: rgba(255, 255, 255, 0.1);
            padding: 1rem 2rem;
            border-radius: 15px;
            backdrop-filter: blur(10px);
            position: relative;
            z-index: 2;
            max-width: 600px;
            margin: 0 auto;
          }

          .parent-note p {
            margin: 0;
            font-size: 1.1rem;
          }

          /* Responsive Design - Mobile First Approach */
          
          /* Tablet and below (768px) */
          @media (max-width: 768px) {

            .hero-section {
              flex-direction: column;
              text-align: center;
              padding: 3rem 1rem 2rem;
              min-height: auto;
            }

            .hero-content {
              max-width: 100%;
              margin-bottom: 2rem;
            }

            .hero-badge {
              padding: 0.4rem 0.8rem;
              font-size: 0.85rem;
              margin-bottom: 0.75rem;
            }

            .hero-content h1 {
              font-size: 2.5rem;
              margin-bottom: 0.75rem;
            }

            .hero-subtitle {
              font-size: 1.4rem;
              margin-bottom: 0.75rem;
            }

            .hero-description {
              font-size: 1rem;
              line-height: 1.5;
              margin-bottom: 1.5rem;
              padding: 0 0.5rem;
            }

            .hero-actions {
              justify-content: center;
              width: 100%;
            }

            .btn-teacher-signup {
              width: 100%;
              max-width: 320px;
              padding: 1rem 1.5rem;
              font-size: 1rem;
            }

            .login-buttons {
              flex-direction: column;
              width: 100%;
              max-width: 320px;
              gap: 1rem;
            }

            .btn-student, .btn-teacher {
              width: 100%;
              min-width: auto;
              padding: 1rem 1.5rem;
            }

            .cartoon-characters {
              width: 250px;
              height: 250px;
              margin-top: 1rem;
            }

            .cartoon-boy, .cartoon-girl {
              font-size: 3rem;
            }

            .floating-star, .floating-heart, .floating-book, .floating-computer {
              font-size: 1.5rem;
            }

            .features-section {
              padding: 3rem 1rem;
            }

            .features-section h2 {
              font-size: 2rem;
              margin-bottom: 2rem;
            }

            .features-grid {
              grid-template-columns: 1fr;
              gap: 1.5rem;
            }

            .feature-card {
              padding: 1.5rem;
            }

            .feature-icon {
              font-size: 3rem;
            }

            .feature-card h3 {
              font-size: 1.3rem;
            }

            .feature-card p {
              font-size: 1rem;
            }

            .cta-section {
              padding: 3rem 1rem;
            }

            .cta-section h2 {
              font-size: 2rem;
              margin-bottom: 0.75rem;
            }

            .cta-section p {
              font-size: 1.1rem;
              margin-bottom: 1.5rem;
              padding: 0 0.5rem;
            }

            .cta-actions {
              margin-bottom: 1.5rem;
              width: 100%;
            }

            .btn-student.btn-large {
              width: 100%;
              max-width: 320px;
              min-width: auto;
              padding: 1.2rem 2rem;
              font-size: 1.1rem;
            }

            .parent-note {
              padding: 1rem 1.5rem;
              margin: 0 0.5rem;
            }

            .parent-note p {
              font-size: 1rem;
              line-height: 1.5;
            }
          }

          /* Small phones (480px and below) */
          @media (max-width: 480px) {

            .hero-section {
              padding: 2rem 0.75rem 1.5rem;
            }

            .hero-badge {
              padding: 0.35rem 0.7rem;
              font-size: 0.75rem;
              margin-bottom: 0.5rem;
            }

            .hero-content h1 {
              font-size: 2rem;
              margin-bottom: 0.5rem;
            }

            .hero-logo {
              height: 50px;
              max-width: 250px;
              margin-bottom: 0.5rem;
            }

            .hero-subtitle {
              font-size: 1.2rem;
              margin-bottom: 0.5rem;
            }

            .hero-description {
              font-size: 0.9rem;
              line-height: 1.4;
              margin-bottom: 1.25rem;
              padding: 0;
            }

            .btn-teacher-signup {
              max-width: 100%;
              padding: 0.9rem 1.25rem;
              font-size: 0.95rem;
            }

            .cartoon-characters {
              width: 200px;
              height: 200px;
            }

            .cartoon-boy, .cartoon-girl {
              font-size: 2.5rem;
            }

            .floating-star, .floating-heart, .floating-book, .floating-computer {
              font-size: 1.25rem;
            }

            .features-section {
              padding: 2rem 0.75rem;
            }

            .features-section h2 {
              font-size: 1.75rem;
              margin-bottom: 1.5rem;
            }

            .features-grid {
              gap: 1.25rem;
            }

            .feature-card {
              padding: 1.25rem;
            }

            .feature-icon {
              font-size: 2.5rem;
              margin-bottom: 0.75rem;
            }

            .feature-card h3 {
              font-size: 1.2rem;
              margin-bottom: 0.75rem;
            }

            .feature-card p {
              font-size: 0.95rem;
              line-height: 1.5;
            }

            .cta-section {
              padding: 2.5rem 0.75rem;
            }

            .cta-badge {
              padding: 0.4rem 0.8rem;
              font-size: 0.85rem;
              margin-bottom: 0.75rem;
            }

            .cta-section h2 {
              font-size: 1.75rem;
              margin-bottom: 0.5rem;
            }

            .cta-section p {
              font-size: 1rem;
              margin-bottom: 1.25rem;
              padding: 0;
            }

            .btn-student.btn-large {
              max-width: 100%;
              padding: 1.1rem 1.75rem;
              font-size: 1rem;
            }

            .parent-note {
              padding: 0.9rem 1.25rem;
              margin: 0;
            }

            .parent-note p {
              font-size: 0.95rem;
            }
          }

          /* Extra small phones (360px and below) */
          @media (max-width: 360px) {
            .hero-content h1 {
              font-size: 1.75rem;
            }

            .hero-logo {
              height: 45px;
              max-width: 220px;
            }

            .hero-subtitle {
              font-size: 1.1rem;
            }

            .hero-description {
              font-size: 0.85rem;
            }

            .features-section h2 {
              font-size: 1.5rem;
            }

            .cta-section h2 {
              font-size: 1.5rem;
            }

            .cartoon-characters {
              width: 180px;
              height: 180px;
            }

            .cartoon-boy, .cartoon-girl {
              font-size: 2rem;
            }
          }

          /* Landscape orientation on mobile */
          @media (max-width: 768px) and (orientation: landscape) {
            .hero-section {
              min-height: 100vh;
              padding: 2rem 1rem;
            }

            .hero-content h1 {
              font-size: 2rem;
            }

            .hero-logo {
              height: 50px;
              max-width: 250px;
            }

            .hero-subtitle {
              font-size: 1.2rem;
            }

            .hero-description {
              font-size: 0.95rem;
            }

            .cartoon-characters {
              width: 200px;
              height: 200px;
            }
          }
        `
      }} />
    </div>
  )
}

export default Home
