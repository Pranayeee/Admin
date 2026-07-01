import React, { useState, useEffect } from 'react';
import '../css/UserManagement.css';

// Enhanced mock data with more details
const mockStudents = [
  { id: 1, name: 'John Doe', rollNo: '2023001', email: 'john@college.edu', status: 'active', role: 'student', department: 'Computer Science', year: '3rd', avatarColor: '#3498db', lastActive: '2 hours ago' },
  { id: 2, name: 'Jane Smith', rollNo: '2023002', email: 'jane@college.edu', status: 'active', role: 'student', department: 'Electronics', year: '2nd', avatarColor: '#e74c3c', lastActive: '5 minutes ago' },
  { id: 3, name: 'Mike Johnson', rollNo: '2023003', email: 'mike@college.edu', status: 'inactive', role: 'student', department: 'Mechanical', year: '4th', avatarColor: '#2ecc71', lastActive: '2 days ago' },
  { id: 4, name: 'Sarah Williams', rollNo: '2023004', email: 'sarah@college.edu', status: 'active', role: 'student', department: 'Civil', year: '1st', avatarColor: '#9b59b6', lastActive: '1 hour ago' },
  { id: 5, name: 'David Brown', rollNo: '2023005', email: 'david@college.edu', status: 'active', role: 'student', department: 'Computer Science', year: '3rd', avatarColor: '#f39c12', lastActive: '30 minutes ago' }
];

const mockFaculty = [
  { id: 1, name: 'Dr. Robert Brown', employeeId: 'FAC001', email: 'robert@college.edu', status: 'active', role: 'faculty', department: 'Computer Science', designation: 'Professor', avatarColor: '#34495e', office: 'CS-101' },
  { id: 2, name: 'Dr. Sarah Wilson', employeeId: 'FAC002', email: 'sarah@college.edu', status: 'active', role: 'faculty', department: 'Mathematics', designation: 'Associate Professor', avatarColor: '#16a085', office: 'MATH-205' },
  { id: 3, name: 'Prof. James Miller', employeeId: 'FAC003', email: 'james@college.edu', status: 'inactive', role: 'faculty', department: 'Physics', designation: 'Assistant Professor', avatarColor: '#d35400', office: 'PHY-102' }
];

const mockOrganizers = [
  { id: 1, name: 'Event Team Alpha', organizerId: 'ORG001', email: 'alpha@college.edu', status: 'active', role: 'organizer', eventsManaged: 5, department: 'Student Council', avatarColor: '#8e44ad', members: 8 },
  { id: 2, name: 'Tech Fest Committee', organizerId: 'ORG002', email: 'techfest@college.edu', status: 'inactive', role: 'organizer', eventsManaged: 3, department: 'Computer Science', avatarColor: '#27ae60', members: 12 },
  { id: 3, name: 'Cultural Committee', organizerId: 'ORG003', email: 'cultural@college.edu', status: 'active', role: 'organizer', eventsManaged: 7, department: 'Arts', avatarColor: '#e67e22', members: 15 }
];

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState(mockStudents);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    switch(activeTab) {
      case 'students':
        setUsers(mockStudents);
        setFilteredUsers(mockStudents); // Show all users initially
        break;
      case 'faculty':
        setUsers(mockFaculty);
        setFilteredUsers(mockFaculty);
        break;
      case 'organizers':
        setUsers(mockOrganizers);
        setFilteredUsers(mockOrganizers);
        break;
      default:
        setUsers(mockStudents);
        setFilteredUsers(mockStudents);
    }
    setSelectedUser(null);
    setIsSidebarOpen(false);
    setIsSearching(false); // Reset search state when tab changes
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      // If search term is empty, show all users
      setFilteredUsers(users);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    // Filter users based on search term only when search button is clicked
    const filtered = users.filter(user => {
      const searchLower = searchTerm.toLowerCase().trim();
      
      // Search in name, ID, email, and department
      return (
        user.name.toLowerCase().includes(searchLower) ||
        (user.rollNo && user.rollNo.toLowerCase().includes(searchLower)) ||
        (user.employeeId && user.employeeId.toLowerCase().includes(searchLower)) ||
        (user.organizerId && user.organizerId.toLowerCase().includes(searchLower)) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.department.toLowerCase().includes(searchLower)
      );
    });
    
    setFilteredUsers(filtered);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setFilteredUsers(users);
    setIsSearching(false);
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsSidebarOpen(true);
  };

  const handleStatusToggle = () => {
    if (!selectedUser) return;
    
    const updatedUsers = users.map(user => 
      user.id === selectedUser.id 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    );
    
    setUsers(updatedUsers);
    
    // Update filtered users as well
    const updatedFilteredUsers = filteredUsers.map(user => 
      user.id === selectedUser.id 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    );
    
    setFilteredUsers(updatedFilteredUsers);
    setSelectedUser({ ...selectedUser, status: selectedUser.status === 'active' ? 'inactive' : 'active' });
  };

  const handleResetPassword = () => {
    if (!selectedUser) return;
    // Implement password reset logic here
    alert(`Password reset link sent to ${selectedUser.email}`);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setTimeout(() => setSelectedUser(null), 300);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const renderUserCard = (user) => (
    <div 
      key={user.id} 
      className={`user-card ${selectedUser?.id === user.id ? 'selected' : ''} ${user.status === 'inactive' ? 'inactive' : ''}`}
      onClick={() => handleUserClick(user)}
    >
      <div className="user-avatar" style={{ background: user.avatarColor }}>
        {getInitials(user.name)}
        <div className={`online-indicator ${user.status === 'active' ? 'online' : 'offline'}`}></div>
      </div>
      <div className="user-info">
        <h4>{user.name}</h4>
        <p className="user-id">
          {user.role === 'student' ? user.rollNo : user.role === 'faculty' ? user.employeeId : user.organizerId}
        </p>
        <p className="user-department">{user.department}</p>
        <div className="user-meta">
          <span className={`status-badge ${user.status}`}>
            {user.status === 'active' ? 'Active' : 'Inactive'}
          </span>
          {user.role === 'student' && <span className="meta-tag">Year {user.year}</span>}
          {user.role === 'organizer' && <span className="meta-tag">{user.eventsManaged} Events</span>}
        </div>
      </div>
      <div className="user-action-arrow">
        <span>→</span>
      </div>
    </div>
  );

  const renderUserDetails = () => {
    if (!selectedUser) return null;

    return (
      <div className={`user-details-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <button className="close-sidebar" onClick={closeSidebar}>×</button>
          <div className="sidebar-user-avatar" style={{ background: selectedUser.avatarColor }}>
            {getInitials(selectedUser.name)}
          </div>
          <h3>{selectedUser.name}</h3>
          <p className="user-role">{selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}</p>
          <span className={`status-badge large ${selectedUser.status}`}>
            {selectedUser.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="sidebar-content">
          <div className="info-section">
            <h4>Personal Information</h4>
            <div className="info-grid">
              <div className="info-item">
                <label>Email</label>
                <span>{selectedUser.email}</span>
              </div>
              <div className="info-item">
                <label>ID</label>
                <span>{selectedUser.rollNo || selectedUser.employeeId || selectedUser.organizerId}</span>
              </div>
              <div className="info-item">
                <label>Department</label>
                <span>{selectedUser.department}</span>
              </div>
              {selectedUser.role === 'student' && (
                <div className="info-item">
                  <label>Academic Year</label>
                  <span>{selectedUser.year} Year</span>
                </div>
              )}
              {selectedUser.role === 'faculty' && (
                <div className="info-item">
                  <label>Designation</label>
                  <span>{selectedUser.designation}</span>
                </div>
              )}
              {selectedUser.role === 'organizer' && (
                <div className="info-item">
                  <label>Events Managed</label>
                  <span>{selectedUser.eventsManaged}</span>
                </div>
              )}
              {selectedUser.lastActive && (
                <div className="info-item">
                  <label>Last Active</label>
                  <span>{selectedUser.lastActive}</span>
                </div>
              )}
            </div>
          </div>

          {selectedUser.role === 'student' && (
            <div className="stats-section">
              <h4>Academic Stats</h4>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-value">85%</span>
                  <span className="stat-label">Attendance</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">3.8</span>
                  <span className="stat-label">GPA</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">12</span>
                  <span className="stat-label">Events</span>
                </div>
              </div>
            </div>
          )}

          <div className="actions-section">
            <h4>Quick Actions</h4>
            <div className="action-buttons">
              <button 
                className={`action-btn ${selectedUser.status === 'active' ? 'warning' : 'success'}`}
                onClick={handleStatusToggle}
              >
                <span className="btn-icon">
                  {selectedUser.status === 'active' ? '⏸️' : '▶️'}
                </span>
                {selectedUser.status === 'active' ? 'Suspend User' : 'Activate User'}
              </button>
              <button className="action-btn primary" onClick={handleResetPassword}>
                <span className="btn-icon">🔑</span>
                Reset Password
              </button>
              <button className="action-btn secondary">
                <span className="btn-icon">✉️</span>
                Send Message
              </button>
              <button className="action-btn danger">
                <span className="btn-icon">📊</span>
                View Activity
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="user-management">
      <div className="management-header">
        
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-container">
           
            <input
              type="text"
              placeholder={`Search ${activeTab} by name or ID.`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={handleClearSearch}
                title="Clear search"
              >
                ×
              </button>
            )}
            <button type="submit" className="search-btn">
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      <div className="management-tabs">
        <button 
          className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          <span className="tab-icon"></span>
          Students
          <span className="tab-count">{mockStudents.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'faculty' ? 'active' : ''}`}
          onClick={() => setActiveTab('faculty')}
        >
          <span className="tab-icon"></span>
          Faculty
          <span className="tab-count">{mockFaculty.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'organizers' ? 'active' : ''}`}
          onClick={() => setActiveTab('organizers')}
        >
          <span className="tab-icon"></span>
          Organizers
          <span className="tab-count">{mockOrganizers.length}</span>
        </button>
      </div>

      <div className="management-content">
        <div className="users-section">
          <div className="section-header">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
            <div className="results-info">
              <span className="results-count">{filteredUsers.length} users found</span>
             
            </div>
          </div>
          <div className="users-grid">
            {filteredUsers.map(renderUserCard)}
          </div>
          {filteredUsers.length === 0 && (
            <div className="no-users">
              <div className="no-users-icon">👥</div>
              <h3>
                {isSearching && searchTerm 
                  ? `No ${activeTab} found matching "${searchTerm}"` 
                  : `No ${activeTab} available`
                }
              </h3>
              <p>
                {isSearching && searchTerm 
                  ? 'Try adjusting your search terms or clear the search to see all users' 
                  : 'There are currently no users in this category'
                }
              </p>
              {isSearching && searchTerm && (
                <button className="action-btn secondary" onClick={handleClearSearch}>
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {renderUserDetails()}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
    </div>
  );
};

export default UserManagement;