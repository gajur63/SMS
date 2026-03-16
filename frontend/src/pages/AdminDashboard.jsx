import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ManageUserModal, SettingsModal } from "../components/ModalDialog";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  useAuth(); // Keep auth context for future features
  const [userModal, setUserModal] = useState(false);
  const [settingsModal, setSettingsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", role: "student", status: "active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "teacher", status: "active" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "student", status: "inactive" },
    { id: 4, name: "Alice Williams", email: "alice@example.com", role: "teacher", status: "active" },
  ]);

  const systemStats = [
    { label: "Total Users", value: "156" },
    { label: "Active Sessions", value: "42" },
    { label: "Pending Approvals", value: "8" },
    { label: "System Health", value: "98%" },
  ];

  const handleAddUser = () => {
    setSelectedUser(null);
    setUserModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setUserModal(true);
  };

  const handleDeleteUser = (userId) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== userId));
    }
  };

  const handleSaveUser = (updatedUser) => {
    if (selectedUser) {
      // Update existing user
      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    } else {
      // Add new user
      setUsers([...users, { ...updatedUser, id: Date.now() }]);
    }
    setUserModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Panel</h1>
        <p className="subtitle">Manage system, users, and settings</p>
      </div>

      <div className="dashboard-grid">
        {/* System Stats */}
        <div className="stats-section">
          {systemStats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Users Management */}
        <div className="section">
          <div className="section-header">
            <h2>User Management</h2>
            <button className="add-btn" onClick={handleAddUser}>+ Add User</button>
          </div>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td><strong>{user.name}</strong></td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="edit-btn"
                        onClick={() => handleEditUser(user)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Settings */}
        <div className="section">
          <div className="section-header">
            <h2>System Settings</h2>
            <button className="add-btn" onClick={() => setSettingsModal(true)}>Manage Settings</button>
          </div>
          <div className="settings-grid">
            <div className="setting-item">
              <p><strong>Maintenance Mode:</strong> Disabled</p>
              <p className="setting-desc">System is running normally</p>
            </div>
            <div className="setting-item">
              <p><strong>Email Notifications:</strong> Enabled</p>
              <p className="setting-desc">Users will receive email notifications</p>
            </div>
            <div className="setting-item">
              <p><strong>Auto Backup:</strong> Enabled</p>
              <p className="setting-desc">Daily backups scheduled at 2:00 AM</p>
            </div>
            <div className="setting-item">
              <p><strong>Two-Factor Auth:</strong> Enabled</p>
              <p className="setting-desc">Required for all user accounts</p>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        <div className="section">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">📝</div>
              <div className="activity-content">
                <p className="activity-title">New user registered</p>
                <p className="activity-time">2 hours ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">👤</div>
              <div className="activity-content">
                <p className="activity-title">User profile updated</p>
                <p className="activity-time">5 hours ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🔐</div>
              <div className="activity-content">
                <p className="activity-title">Password changed</p>
                <p className="activity-time">1 day ago</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⚙️</div>
              <div className="activity-content">
                <p className="activity-title">System settings updated</p>
                <p className="activity-time">2 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Management Modal */}
      <ManageUserModal
        isOpen={userModal}
        onClose={() => {
          setUserModal(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        onSave={handleSaveUser}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsModal}
        onClose={() => setSettingsModal(false)}
      />
    </div>
  );
}
