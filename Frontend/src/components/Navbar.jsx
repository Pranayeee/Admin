import React, { useState } from 'react';
import '../css/Navbar.css';

const Navbar = ({ activeComponent, setActiveComponent }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { key: 'dashboard', label: 'Home', component: 'Dashboard'},
    { key: 'userManagement', label: 'User Management', component: 'UserManagement'},
    { key: 'eventManagement', label: 'Event Management', component: 'EventManagement'},
    { key: 'clubsDepartments', label: 'Clubs & Departments', component: 'ClubsDepartments'},
    { key: 'PostEvent_Engagement', label: 'PostEvent', component: 'PostEvent_Engagement'},
    { key: 'AnnouncementPage', label: 'Announcement', component: 'AnnouncementPage' },
    { key: 'CertificatesAchievements', label: 'Certificates', component: 'CertificatesAchievements' },
    { key: 'Notifications', label: 'Notifications', component: 'Notifications' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuItemClick = (component) => {
    setActiveComponent(component);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
      

        {/* Desktop Menu */}
        <ul className="navbar-menu">
          {menuItems.map(item => (
            <li key={item.key} className="navbar-item">
              <button
                className={`navbar-link ${activeComponent === item.key ? 'active' : ''}`}
                onClick={() => handleMenuItemClick(item.key)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

       

        {/* Mobile Menu Button */}
        <button 
          className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="navbar-toggle-icon"></span>
          <span className="navbar-toggle-icon"></span>
          <span className="navbar-toggle-icon"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div className="user-profile-mobile">
            <div className="user-avatar">AD</div>
            <div className="user-info">
              <span className="user-name">Admin User</span>
              <span className="user-role">Event Administrator</span>
            </div>
          </div>
        </div>
        <ul className="navbar-mobile-list">
          {menuItems.map(item => (
            <li key={item.key} className="navbar-mobile-item">
              <button
                className={`navbar-mobile-link ${activeComponent === item.key ? 'active' : ''}`}
                onClick={() => handleMenuItemClick(item.key)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;