import React, { useState } from 'react';
import '../css/PostEvent_Engagement.css';

const PostEvent_Engagement = () => {
  const [activeTab, setActiveTab] = useState('feedback');
  const [events] = useState([
    {
      id: 1,
      name: 'Tech Fest 2025',
      date: '2025-4-15',
      organizer: 'Computer Science Club',
      venue: 'Main Auditorium',
      attendees: 350,
      rating: 4.2,
      status: 'completed'
    },
    {
      id: 2,
      name: 'Cultural Night',
      date: '2025-6-10',
      organizer: 'Cultural Committee',
      venue: 'Open Air Theater',
      attendees: 500,
      rating: 4.5,
      status: 'completed'
    },
    {
      id: 3,
      name: 'Sports Week',
      date: '2025-6-05',
      organizer: 'Sports Club',
      venue: 'Sports Complex',
      attendees: 200,
      rating: 3.8,
      status: 'completed'
    },
    {
      id: 4,
      name: 'Career Workshop',
      date: '2025-7-20',
      organizer: 'Placement Cell',
      venue: 'Seminar Hall',
      attendees: 150,
      rating: 4.7,
      status: 'completed'
    }
  ]);

  const [feedbackData] = useState([
    {
      id: 1,
      eventId: 1,
      studentName: 'Alice Johnson',
      studentId: 'S12345',
      rating: 5,
      comment: 'Amazing event! The workshops were very informative and well-organized.',
      timestamp: '2025-2-16 10:30',
      sentiment: 'positive'
    },
    {
      id: 2,
      eventId: 1,
      studentName: 'Bob Smith',
      studentId: 'S12346',
      rating: 4,
      comment: 'Good event but the food could have been better.',
      timestamp: '2025-7-16 11:15',
      sentiment: 'neutral'
    },
    {
      id: 3,
      eventId: 2,
      studentName: 'Carol Davis',
      studentId: 'S12347',
      rating: 5,
      comment: 'Best cultural event ever! The performances were outstanding.',
      timestamp: '2025-5-11 09:45',
      sentiment: 'positive'
    },
    {
      id: 4,
      eventId: 3,
      studentName: 'David Wilson',
      studentId: 'S12348',
      rating: 3,
      comment: 'Some events started late and there was confusion about schedules.',
      timestamp: '2024-6-06 14:20',
      sentiment: 'negative'
    }
  ]);

  const [analytics] = useState({
    totalEvents: 15,
    totalAttendees: 2500,
    averageRating: 4.3,
    feedbackCount: 89,
    popularEvent: 'Tech Fest 2025'
  });

  const [selectedEvent, setSelectedEvent] = useState(events[0]);

  const getEventFeedback = (eventId) => {
    return feedbackData.filter(feedback => feedback.eventId === eventId);
  };

  const getSentimentIcon = (sentiment) => {
    switch(sentiment) {
      case 'positive':
        return 'fas fa-smile-beam text-success';
      case 'negative':
        return 'fas fa-frown text-danger';
      default:
        return 'fas fa-meh text-warning';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index} 
        className={`fas fa-star ${index < rating ? 'text-warning' : 'text-muted'}`}
      ></i>
    ));
  };

  return (
    <div className="post-event-container">
      

      <div className="container">
      

        {/* Analytics Overview */}
        <div className="analytics-overview">
          <div className="analytics-card">
            <div className="analytics-icon total-events">
              <i className="fas fa-calendar-check"></i>
            </div>
            <div className="analytics-content">
              <h3>{analytics.totalEvents}</h3>
              <p>Total Events</p>
            </div>
          </div>
          
          <div className="analytics-card">
            <div className="analytics-icon total-attendees">
              <i className="fas fa-users"></i>
            </div>
            <div className="analytics-content">
              <h3>{analytics.totalAttendees}</h3>
              <p>Total Attendees</p>
            </div>
          </div>
          
          <div className="analytics-card">
            <div className="analytics-icon avg-rating">
              <i className="fas fa-star"></i>
            </div>
            <div className="analytics-content">
              <h3>{analytics.averageRating}</h3>
              <p>Average Rating</p>
            </div>
          </div>
          
          <div className="analytics-card">
            <div className="analytics-icon feedback-count">
              <i className="fas fa-comments"></i>
            </div>
            <div className="analytics-content">
              <h3>{analytics.feedbackCount}</h3>
              <p>Feedback Received</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tabs-navigation">
          <button 
            className={`tab-btn ${activeTab === 'feedback' ? 'active' : ''}`}
            onClick={() => setActiveTab('feedback')}
          >
            <i className="fas fa-comment-dots"></i>
            Event Feedback
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fas fa-chart-bar"></i>
            Analytics
          </button>
          <button 
            className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <i className="fas fa-file-alt"></i>
            Reports
          </button>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {activeTab === 'feedback' && (
            <div className="feedback-tab">
              <div className="events-sidebar">
                <h3>Recent Events</h3>
                <div className="events-list">
                  {events.map(event => (
                    <div 
                      key={event.id} 
                      className={`event-item ${selectedEvent.id === event.id ? 'active' : ''}`}
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className="event-info">
                        <h4>{event.name}</h4>
                        <p>{event.date} • {event.venue}</p>
                        <div className="event-stats">
                          <span><i className="fas fa-users"></i> {event.attendees}</span>
                          <span><i className="fas fa-star"></i> {event.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feedback-content">
                <div className="feedback-header">
                  <h3>Feedback for {selectedEvent.name}</h3>
                  <div className="event-rating">
                    <span>Overall Rating: </span>
                    {renderStars(selectedEvent.rating)}
                    <span className="rating-value">{selectedEvent.rating}/5</span>
                  </div>
                </div>

                <div className="feedback-list">
                  {getEventFeedback(selectedEvent.id).length > 0 ? (
                    getEventFeedback(selectedEvent.id).map(feedback => (
                      <div key={feedback.id} className="feedback-card">
                        <div className="feedback-header">
                          <div className="student-info">
                            <div className="student-avatar">
                              {feedback.studentName.charAt(0)}
                            </div>
                            <div>
                              <h5>{feedback.studentName}</h5>
                              <p>{feedback.studentId}</p>
                            </div>
                          </div>
                          <div className="feedback-meta">
                            <div className="rating">
                              {renderStars(feedback.rating)}
                            </div>
                            <span className="timestamp">{feedback.timestamp}</span>
                          </div>
                        </div>
                        <div className="feedback-body">
                          <p>{feedback.comment}</p>
                          <div className="sentiment">
                            <i className={getSentimentIcon(feedback.sentiment)}></i>
                            <span className={`sentiment-text ${feedback.sentiment}`}>
                              {feedback.sentiment.charAt(0).toUpperCase() + feedback.sentiment.slice(1)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-feedback">
                      <i className="fas fa-comment-slash"></i>
                      <p>No feedback available for this event yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="analytics-tab">
              <div className="charts-container">
                <div className="chart-card">
                  <h4>Event Ratings Distribution</h4>
                  <div className="chart-placeholder">
                    <i className="fas fa-chart-pie"></i>
                    <p>Rating distribution chart will be displayed here</p>
                  </div>
                </div>
                <div className="chart-card">
                  <h4>Attendance Trends</h4>
                  <div className="chart-placeholder">
                    <i className="fas fa-chart-line"></i>
                    <p>Attendance trends chart will be displayed here</p>
                  </div>
                </div>
                <div className="chart-card">
                  <h4>Feedback Sentiment Analysis</h4>
                  <div className="chart-placeholder">
                    <i className="fas fa-chart-bar"></i>
                    <p>Sentiment analysis chart will be displayed here</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="reports-tab">
              <div className="reports-header">
                <h3>Event Performance Reports</h3>
                <button className="btn-generate-report">
                  <i className="fas fa-download"></i>
                  Generate Report
                </button>
              </div>
              
              <div className="reports-list">
                <div className="report-card">
                  <div className="report-icon">
                    <i className="fas fa-file-excel"></i>
                  </div>
                  <div className="report-info">
                    <h4>Q3 2025 Event Analysis</h4>
                    <p>Comprehensive report of all events from July - September 2025</p>
                    <span className="report-date">Generated: 2025-5-01</span>
                  </div>
                  <div className="report-actions">
                    <button className="btn-download">
                      <i className="fas fa-download"></i>
                    </button>
                  </div>
                </div>

                <div className="report-card">
                  <div className="report-icon">
                    <i className="fas fa-file-pdf"></i>
                  </div>
                  <div className="report-info">
                    <h4>Tech Fest 2025 Feedback Summary</h4>
                    <p>Detailed analysis of participant feedback and suggestions</p>
                    <span className="report-date">Generated: 2025-10-18</span>
                  </div>
                  <div className="report-actions">
                    <button className="btn-download">
                      <i className="fas fa-download"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostEvent_Engagement;