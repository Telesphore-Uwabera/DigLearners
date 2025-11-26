import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/icons/Icon';
import adminApiService from '../../services/adminApiService';
import '../../components/DashboardStyles.css';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminApiService.getDashboardData();
      if (response.success && response.data) {
        setDashboardData(response.data);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message);
      // Set fallback data
      setDashboardData({
        stats: {
          totalUsers: 0,
          totalTeachers: 0,
          totalStudents: 0,
          totalLessons: 0,
          totalClasses: 0,
          activeUsers: 0
        },
        userStatistics: {
          learners: { count: 0, percentage: 0 },
          teachers: { count: 0, percentage: 0 },
          parents: { count: 0, percentage: 0 },
          admins: { count: 0, percentage: 0 }
        },
        platformActivity: {
          activeToday: 0,
          lessonsCompleted: 0,
          badgesAwarded: 0,
          avgSessionTime: 0
        },
        recentUsers: [],
        recentLessons: [],
        recentActivity: []
      });
    } finally {
      setLoading(false);
    }
  };

  // Helper function to format time ago
  const getTimeAgo = (dateString) => {
    if (!dateString) return 'Unknown time';
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
  };
  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <h2>Loading Dashboard...</h2>
          <p>Fetching latest data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="page-container">
        <div className="page-header">
          <div className="header-content">
            <h1>Admin Dashboard</h1>
            <p>Manage the entire DigLearners platform</p>
          </div>
        </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Icon name="users" size={24} />
          </div>
          <div className="stat-content">
            <h3>{dashboardData?.stats?.totalUsers || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Icon name="student" size={24} />
          </div>
          <div className="stat-content">
            <h3>{dashboardData?.stats?.totalStudents || 0}</h3>
            <p>Active Learners</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Icon name="teacher" size={24} />
          </div>
          <div className="stat-content">
            <h3>{dashboardData?.stats?.totalTeachers || 0}</h3>
            <p>Teachers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Icon name="book" size={24} />
          </div>
          <div className="stat-content">
            <h3>{dashboardData?.stats?.totalLessons || 0}</h3>
            <p>Total Lessons</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <Link to="/dashboard/users" className="dashboard-card">
          <div className="card-icon">
            <Icon name="users" size={32} />
          </div>
          <div className="card-content">
            <h3>User Management</h3>
            <p>Manage all users, roles, and permissions</p>
            <div className="card-stats">
              <span>{dashboardData?.stats?.totalUsers || 0} total users</span>
            </div>
          </div>
          <div className="card-arrow">→</div>
        </Link>
        
        <Link to="/dashboard/content" className="dashboard-card">
          <div className="card-icon">
            <Icon name="book" size={32} />
          </div>
          <div className="card-content">
            <h3>Content Management</h3>
            <p>Create and manage educational content</p>
            <div className="card-stats">
              <span>{dashboardData?.stats?.totalLessons || 0} lessons available</span>
            </div>
          </div>
          <div className="card-arrow">→</div>
        </Link>
        
        <Link to="/dashboard/analytics" className="dashboard-card">
          <div className="card-icon">
            <Icon name="analytics" size={32} />
          </div>
          <div className="card-content">
            <h3>Analytics</h3>
            <p>Platform-wide analytics and insights</p>
            <div className="card-stats">
              <span>View detailed reports</span>
            </div>
          </div>
          <div className="card-arrow">→</div>
        </Link>
        
        <Link to="/dashboard/settings" className="dashboard-card">
          <div className="card-icon">
            <Icon name="settings" size={32} />
          </div>
          <div className="card-content">
            <h3>System Settings</h3>
            <p>Configure platform settings and preferences</p>
            <div className="card-stats">
              <span>Manage configurations</span>
            </div>
          </div>
          <div className="card-arrow">→</div>
        </Link>
        
        <Link to="/dashboard/reports" className="dashboard-card">
          <div className="card-icon">
            <Icon name="report" size={32} />
          </div>
          <div className="card-content">
            <h3>Reports</h3>
            <p>Generate and view system reports</p>
            <div className="card-stats">
              <span>View reports</span>
            </div>
          </div>
          <div className="card-arrow">→</div>
        </Link>
      </div>

      <div className="content-section">
        <h2>Platform Overview</h2>
        <div className="overview-grid">
          <div className="overview-card">
            <h3>User Statistics</h3>
            <div className="stat-list">
              <div className="stat-row">
                <span className="stat-label">Learners:</span>
                <span className="stat-value">
                  {dashboardData?.userStatistics?.learners?.count || 0} ({dashboardData?.userStatistics?.learners?.percentage || 0}%)
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Teachers:</span>
                <span className="stat-value">
                  {dashboardData?.userStatistics?.teachers?.count || 0} ({dashboardData?.userStatistics?.teachers?.percentage || 0}%)
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Parents:</span>
                <span className="stat-value">
                  {dashboardData?.userStatistics?.parents?.count || 0} ({dashboardData?.userStatistics?.parents?.percentage || 0}%)
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Admins:</span>
                <span className="stat-value">
                  {dashboardData?.userStatistics?.admins?.count || 0} ({dashboardData?.userStatistics?.admins?.percentage || 0}%)
                </span>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <h3>Platform Activity</h3>
            <div className="stat-list">
              <div className="stat-row">
                <span className="stat-label">Active Today:</span>
                <span className="stat-value">{dashboardData?.platformActivity?.activeToday || 0} users</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Lessons Completed:</span>
                <span className="stat-value">{dashboardData?.platformActivity?.lessonsCompleted?.toLocaleString() || 0}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Badges Awarded:</span>
                <span className="stat-value">{dashboardData?.platformActivity?.badgesAwarded?.toLocaleString() || 0}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Avg Session Time:</span>
                <span className="stat-value">{dashboardData?.platformActivity?.avgSessionTime || 0} minutes</span>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <h3>System Health</h3>
            <div className="stat-list">
              <div className="stat-row">
                <span className="stat-label">Server Status:</span>
                <span className="stat-value status-good">
                  <Icon name="check" size={16} style={{ marginRight: '4px' }} />
                  Online
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Database:</span>
                <span className="stat-value status-good">
                  <Icon name="check" size={16} style={{ marginRight: '4px' }} />
                  Healthy
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Total Users:</span>
                <span className="stat-value">{dashboardData?.stats?.totalUsers || 0}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Total Lessons:</span>
                <span className="stat-value">{dashboardData?.stats?.totalLessons || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent System Activity</h2>
        <div className="activity-list">
          {dashboardData?.recentActivity && dashboardData.recentActivity.length > 0 ? (
            dashboardData.recentActivity.map((activity, index) => {
              const timeAgo = getTimeAgo(activity.time);
              return (
                <div key={index} className="activity-item">
                  <div className="activity-icon">
                    <Icon name={activity.icon || 'info'} size={20} />
                  </div>
                  <div className="activity-content">
                    <p><strong>{activity.message}</strong></p>
                    <span className="activity-time">{timeAgo}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="activity-item">
              <div className="activity-content">
                <p>No recent activity</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
};

export default AdminDashboard;

