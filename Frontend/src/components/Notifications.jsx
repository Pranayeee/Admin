import React, { useState } from 'react';
import '../css/Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'student_organizer_request',
      title: 'Student Organizer Request',
      message: 'John Doe has requested access to become a student organizer',
      timestamp: '2025-6-15 14:30',
      status: 'pending',
      studentName: 'John Doe',
      studentId: 'S12345'
    },
    {
      id: 2,
      type: 'event_approval',
      title: 'Event Approval Required',
      message: 'Tech Fest 2023 needs your approval',
      timestamp: '2025-8-14 10:15',
      status: 'pending',
      eventName: 'Tech Fest 2023',
      organizer: 'Computer Science Club'
    },
    {
      id: 3,
      type: 'venue_request',
      title: 'Venue Booking Request',
      message: 'Cultural Committee requesting Auditorium for Diwali Celebration',
      timestamp: '2025-3-13 16:45',
      status: 'pending',
      venue: 'Main Auditorium',
      date: '2023-11-10',
      organizer: 'Cultural Committee'
    },
    {
      id: 4,
      type: 'budget_approval',
      title: 'Budget Approval Required',
      message: 'Sports Week budget needs approval',
      timestamp: '2025-4-12 09:20',
      status: 'pending',
      eventName: 'Sports Week',
      amount: '₹15,000'
    },
    {
      id: 5,
      type: 'event_reminder',
      title: 'Upcoming Event',
      message: 'Career Guidance Workshop starts in 2 days',
      timestamp: '2025-7-11 11:30',
      status: 'info',
      eventName: 'Career Guidance Workshop',
      date: '2023-10-17'
    }
  ]);

  const handleApprove = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, status: 'approved' } : notification
    ));
  };

  const handleReject = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, status: 'rejected' } : notification
    ));
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'student_organizer_request':
        return 'fas fa-user-graduate';
      case 'event_approval':
        return 'fas fa-calendar-check';
      case 'venue_request':
        return 'fas fa-building';
      case 'budget_approval':
        return 'fas fa-money-bill-wave';
      case 'event_reminder':
        return 'fas fa-bell';
      default:
        return 'fas fa-bell';
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <span className="status-badge pending">Pending</span>;
      case 'approved':
        return <span className="status-badge approved">Approved</span>;
      case 'rejected':
        return <span className="status-badge rejected">Rejected</span>;
      case 'info':
        return <span className="status-badge info">Info</span>;
      default:
        return <span className="status-badge pending">Pending</span>;
    }
  };

  const pendingNotifications = notifications.filter(n => n.status === 'pending');
  const resolvedNotifications = notifications.filter(n => n.status !== 'pending');

  return (
    <div className="notifications-container">
     

      <div className="container">
       


        <div className="notifications-section">
          <h3>Action Required ({pendingNotifications.length})</h3>
          <div className="notifications-grid">
            {pendingNotifications.map(notification => (
              <div key={notification.id} className="notification-card pending">
                <div className="notification-header">
                  <div className="notification-icon">
                    <i className={getNotificationIcon(notification.type)}></i>
                  </div>
                  <div className="notification-title">
                    <h4>{notification.title}</h4>
                    {getStatusBadge(notification.status)}
                  </div>
                  <span className="notification-time">{notification.timestamp}</span>
                </div>
                
                <div className="notification-body">
                  <p>{notification.message}</p>
                  
                  {notification.type === 'student_organizer_request' && (
                    <div className="notification-details">
                      <p><strong>Student:</strong> {notification.studentName}</p>
                      <p><strong>ID:</strong> {notification.studentId}</p>
                    </div>
                  )}
                  
                  {notification.type === 'event_approval' && (
                    <div className="notification-details">
                      <p><strong>Event:</strong> {notification.eventName}</p>
                      <p><strong>Organizer:</strong> {notification.organizer}</p>
                    </div>
                  )}
                  
                  {notification.type === 'venue_request' && (
                    <div className="notification-details">
                      <p><strong>Venue:</strong> {notification.venue}</p>
                      <p><strong>Date:</strong> {notification.date}</p>
                      <p><strong>Requested by:</strong> {notification.organizer}</p>
                    </div>
                  )}
                  
                  {notification.type === 'budget_approval' && (
                    <div className="notification-details">
                      <p><strong>Event:</strong> {notification.eventName}</p>
                      <p><strong>Amount:</strong> {notification.amount}</p>
                    </div>
                  )}
                </div>
                
                <div className="notification-actions">
                  <button 
                    className="btn-approve"
                    onClick={() => handleApprove(notification.id)}
                  >
                    <i className="fas fa-check"></i> Approve
                  </button>
                  <button 
                    className="btn-reject"
                    onClick={() => handleReject(notification.id)}
                  >
                    <i className="fas fa-times"></i> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="notifications-section">
          <h3>Resolved Notifications</h3>
          <div className="notifications-grid">
            {resolvedNotifications.map(notification => (
              <div key={notification.id} className={`notification-card ${notification.status}`}>
                <div className="notification-header">
                  <div className="notification-icon">
                    <i className={getNotificationIcon(notification.type)}></i>
                  </div>
                  <div className="notification-title">
                    <h4>{notification.title}</h4>
                    {getStatusBadge(notification.status)}
                  </div>
                  <span className="notification-time">{notification.timestamp}</span>
                </div>
                
                <div className="notification-body">
                  <p>{notification.message}</p>
                  
                  {notification.type === 'student_organizer_request' && (
                    <div className="notification-details">
                      <p><strong>Student:</strong> {notification.studentName}</p>
                    </div>
                  )}
                  
                  {notification.type === 'event_approval' && (
                    <div className="notification-details">
                      <p><strong>Event:</strong> {notification.eventName}</p>
                    </div>
                  )}
                </div>
                
                <div className="notification-resolved">
                  <i className="fas fa-check-circle"></i>
                  <span>Action completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;