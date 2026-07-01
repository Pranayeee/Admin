import React, { useState, useEffect } from 'react';
import '../css/EventManagement.css';

// Mock data for events
const mockEvents = [
  {
    id: 1,
    title: "Annual Tech Fest 2024",
    organizer: "Tech Club",
    type: "Festival",
    status: "approved",
    venue: "Main Auditorium",
    date: "2024-03-15",
    time: "10:00 AM - 6:00 PM",
    participants: {
      registered: 450,
      max: 500,
      attended: 420
    },
    registrationDeadline: "2024-03-10",
    description: "Annual technology festival showcasing innovations and competitions",
    guidelines: {
      maxParticipants: 500,
      deadline: "2024-03-10",
      requirements: "College ID required"
    },
    committee: "Technical Committee",
    budget: 50000,
    createdAt: "2024-01-15",
    lastUpdated: "2024-02-20"
  },
  {
    id: 2,
    title: "Cultural Night",
    organizer: "Cultural Committee",
    type: "Cultural",
    status: "waiting",
    venue: "Open Air Theater",
    date: "2024-04-20",
    time: "6:00 PM - 11:00 PM",
    participants: {
      registered: 300,
      max: 400,
      attended: 0
    },
    registrationDeadline: "2024-04-15",
    description: "An evening of cultural performances and music",
    guidelines: {
      maxParticipants: 400,
      deadline: "2024-04-15",
      requirements: "Prior registration mandatory"
    },
    committee: "Cultural Board",
    budget: 30000,
    createdAt: "2024-02-01",
    lastUpdated: "2024-02-25"
  },
  {
    id: 3,
    title: "Sports Tournament",
    organizer: "Sports Club",
    type: "Sports",
    status: "rejected",
    venue: "Sports Complex",
    date: "2024-03-10",
    time: "8:00 AM - 5:00 PM",
    participants: {
      registered: 200,
      max: 300,
      attended: 0
    },
    registrationDeadline: "2024-03-05",
    description: "Inter-department sports competition",
    guidelines: {
      maxParticipants: 300,
      deadline: "2024-03-05",
      requirements: "Sports attire required"
    },
    committee: "Sports Authority",
    budget: 25000,
    createdAt: "2024-01-20",
    lastUpdated: "2024-02-18",
    rejectionReason: "Venue not available on requested date"
  },
  {
    id: 4,
    title: "Workshop on AI",
    organizer: "Computer Science Dept",
    type: "Workshop",
    status: "approved",
    venue: "CS Lab 101",
    date: "2024-02-28",
    time: "2:00 PM - 5:00 PM",
    participants: {
      registered: 45,
      max: 50,
      attended: 42
    },
    registrationDeadline: "2024-02-25",
    description: "Hands-on workshop on Artificial Intelligence fundamentals",
    guidelines: {
      maxParticipants: 50,
      deadline: "2024-02-25",
      requirements: "Laptop required"
    },
    committee: "Academic Committee",
    budget: 15000,
    createdAt: "2024-01-30",
    lastUpdated: "2024-02-22"
  },
  {
    id: 5,
    title: "Startup Conclave",
    organizer: "Entrepreneurship Cell",
    type: "Conference",
    status: "waiting",
    venue: "Business School Auditorium",
    date: "2024-05-05",
    time: "9:00 AM - 4:00 PM",
    participants: {
      registered: 120,
      max: 200,
      attended: 0
    },
    registrationDeadline: "2024-04-30",
    description: "Conference for aspiring entrepreneurs and startups",
    guidelines: {
      maxParticipants: 200,
      deadline: "2024-04-30",
      requirements: "Business idea submission"
    },
    committee: "E-Cell Board",
    budget: 75000,
    createdAt: "2024-02-10",
    lastUpdated: "2024-02-27"
  }
];

const EventManagement = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);

  // Filter events based on active tab
  useEffect(() => {
    let filtered = mockEvents;
    
    if (activeTab !== 'all') {
      filtered = mockEvents.filter(event => event.status === activeTab);
    }
    
    setFilteredEvents(filtered);
    setSelectedEvent(null);
    setIsSidebarOpen(false);
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setFilteredEvents(mockEvents);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    const filtered = mockEvents.filter(event => {
      const searchLower = searchTerm.toLowerCase().trim();
      return (
        event.title.toLowerCase().includes(searchLower) ||
        event.organizer.toLowerCase().includes(searchLower) ||
        event.venue.toLowerCase().includes(searchLower) ||
        event.type.toLowerCase().includes(searchLower) ||
        event.committee.toLowerCase().includes(searchLower)
      );
    });
    
    setFilteredEvents(filtered);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setFilteredEvents(mockEvents);
    setIsSearching(false);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsSidebarOpen(true);
    setEditingEvent(null);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setTimeout(() => {
      setSelectedEvent(null);
      setEditingEvent(null);
    }, 300);
  };

  const handleStatusChange = (newStatus) => {
    if (!selectedEvent) return;
    
    const updatedEvents = mockEvents.map(event =>
      event.id === selectedEvent.id ? { ...event, status: newStatus } : event
    );
    
    setFilteredEvents(updatedEvents.filter(event => 
      activeTab === 'all' || event.status === activeTab
    ));
    
    setSelectedEvent({ ...selectedEvent, status: newStatus });
  };

  const handleEdit = () => {
    setEditingEvent({ ...selectedEvent });
  };

  const handleSaveEdit = () => {
    if (!editingEvent) return;
    
    const updatedEvents = mockEvents.map(event =>
      event.id === editingEvent.id ? editingEvent : event
    );
    
    setFilteredEvents(updatedEvents.filter(event => 
      activeTab === 'all' || event.status === activeTab
    ));
    
    setSelectedEvent(editingEvent);
    setEditingEvent(null);
  };

  const handleCancelEdit = () => {
    setEditingEvent(null);
  };

  const handleDeleteEvent = () => {
    if (!selectedEvent) return;
    
    if (window.confirm(`Are you sure you want to delete "${selectedEvent.title}"? This action cannot be undone.`)) {
      const updatedEvents = mockEvents.filter(event => event.id !== selectedEvent.id);
      setFilteredEvents(updatedEvents.filter(event => 
        activeTab === 'all' || event.status === activeTab
      ));
      closeSidebar();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#1e90ff'; // Blue
      case 'waiting': return '#ff8c00'; // Orange
      case 'rejected': return '#ff4500'; // Red-orange
      default: return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return '✅';
      case 'waiting': return '⏳';
      case 'rejected': return '❌';
      default: return '📅';
    }
  };

  const getParticipantPercentage = (event) => {
    return Math.round((event.participants.registered / event.participants.max) * 100);
  };

  const isParticipantLimitExceeded = (event) => {
    return event.participants.registered > event.participants.max;
  };

  const renderEventCard = (event) => (
    <div 
      key={event.id} 
      className={`event-card ${selectedEvent?.id === event.id ? 'selected' : ''} status-${event.status}`}
      onClick={() => handleEventClick(event)}
    >
      <div className="event-header">
        <div className="event-status" style={{ backgroundColor: getStatusColor(event.status) }}>
          <span className="status-icon">{getStatusIcon(event.status)}</span>
          <span className="status-text">{event.status.toUpperCase()}</span>
        </div>
        <div className="event-type">{event.type}</div>
      </div>
      
      <div className="event-content">
        <h3 className="event-title">{event.title}</h3>
        <div className="event-organizer">
          <span></span>
          {event.organizer} • {event.committee}
        </div>
        
        <div className="event-details">
          <div className="detail-item">
            <span></span>
            <span>{event.venue}</span>
          </div>
          <div className="detail-item">
            <span></span>
            <span>{event.date} | {event.time}</span>
          </div>
        </div>
        
        <div className="participants-info">
          <div className="participants-header">
            <span>Participants</span>
            <span className={`participants-count ${isParticipantLimitExceeded(event) ? 'exceeded' : ''}`}>
              {event.participants.registered} / {event.participants.max}
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill ${isParticipantLimitExceeded(event) ? 'exceeded' : ''}`}
              style={{ width: `${Math.min(getParticipantPercentage(event), 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div className="event-footer">
          <div className="budget">Budget: ₹{event.budget.toLocaleString()}</div>
          <div className="deadline">Reg Deadline: {event.registrationDeadline}</div>
        </div>
      </div>
    </div>
  );

  const renderEventDetails = () => {
    if (!selectedEvent) return null;

    return (
      <div className={`event-details-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <button className="close-sidebar" onClick={closeSidebar}>×</button>
          <div className="sidebar-event-title">
            <h3>{selectedEvent.title}</h3>
            <div className="event-type-badge">{selectedEvent.type}</div>
          </div>
          <div className="event-status-large" style={{ backgroundColor: getStatusColor(selectedEvent.status) }}>
            {getStatusIcon(selectedEvent.status)} {selectedEvent.status.toUpperCase()}
          </div>
        </div>

        <div className="sidebar-content">
          {editingEvent ? (
            <div className="edit-form">
              <h4>Edit Event Details</h4>
              <div className="form-group">
                <label>Event Title</label>
                <input 
                  type="text" 
                  value={editingEvent.title} 
                  onChange={(e) => setEditingEvent({...editingEvent, title: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Venue</label>
                <input 
                  type="text" 
                  value={editingEvent.venue} 
                  onChange={(e) => setEditingEvent({...editingEvent, venue: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={editingEvent.date} 
                  onChange={(e) => setEditingEvent({...editingEvent, date: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input 
                  type="text" 
                  value={editingEvent.time} 
                  onChange={(e) => setEditingEvent({...editingEvent, time: e.target.value})}
                />
              </div>
              <div className="form-actions">
                <button className="action-btn success" onClick={handleSaveEdit}>Save Changes</button>
                <button className="action-btn secondary" onClick={handleCancelEdit}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="info-section">
                <h4>Event Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Organizer</label>
                    <span>{selectedEvent.organizer}</span>
                  </div>
                  <div className="info-item">
                    <label>Committee</label>
                    <span>{selectedEvent.committee}</span>
                  </div>
                  <div className="info-item">
                    <label>Venue</label>
                    <span>{selectedEvent.venue}</span>
                  </div>
                  <div className="info-item">
                    <label>Date & Time</label>
                    <span>{selectedEvent.date} | {selectedEvent.time}</span>
                  </div>
                  <div className="info-item">
                    <label>Registration Deadline</label>
                    <span>{selectedEvent.registrationDeadline}</span>
                  </div>
                  <div className="info-item">
                    <label>Budget</label>
                    <span>₹{selectedEvent.budget.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="stats-section">
                <h4>Participation Stats</h4>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-value">{selectedEvent.participants.registered}</span>
                    <span className="stat-label">Registered</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{selectedEvent.participants.max}</span>
                    <span className="stat-label">Max Limit</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{selectedEvent.participants.attended}</span>
                    <span className="stat-label">Attended</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{getParticipantPercentage(selectedEvent)}%</span>
                    <span className="stat-label">Capacity</span>
                  </div>
                </div>
                {isParticipantLimitExceeded(selectedEvent) && (
                  <div className="warning-alert">
                    ⚠️ Participant limit exceeded by {selectedEvent.participants.registered - selectedEvent.participants.max} attendees
                  </div>
                )}
              </div>

              <div className="description-section">
                <h4>Event Description</h4>
                <p>{selectedEvent.description}</p>
              </div>

              {selectedEvent.rejectionReason && (
                <div className="rejection-section">
                  <h4>Rejection Reason</h4>
                  <p>{selectedEvent.rejectionReason}</p>
                </div>
              )}

              <div className="actions-section">
                <h4>Event Actions</h4>
                <div className="action-buttons">
                  <button className="action-btn primary" onClick={handleEdit}>
                    <span></span>
                    Edit Details
                  </button>
                  
                  {selectedEvent.status === 'waiting' && (
                    <>
                      <button className="action-btn success" onClick={() => handleStatusChange('approved')}>
                        <span></span>
                        Approve Event
                      </button>
                      <button className="action-btn warning" onClick={() => handleStatusChange('rejected')}>
                        <span></span>
                        Reject Event
                      </button>
                    </>
                  )}
                  
                  {selectedEvent.status === 'approved' && (
                    <button className="action-btn warning" onClick={() => handleStatusChange('waiting')}>
                      <span></span>
                      Set to Waiting
                    </button>
                  )}
                  
                  <button className="action-btn danger" onClick={handleDeleteEvent}>
                    <span></span>
                    Delete Event
                  </button>
                  
                  <button className="action-btn secondary" onClick={() => setShowGuidelinesModal(true)}>
                    <span></span>
                    View Guidelines
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const getEventsCount = (status) => {
    return mockEvents.filter(event => status === 'all' || event.status === status).length;
  };

  return (
    <div className="event-oversight">
      {/* Fixed Header Section */}
      <div className="management-header">
        <div className="header-content">
          <h1>Event Management</h1>
          
        </div>
        
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-container">
            <span className="search-icon"></span>
            <input
              type="text"
              placeholder="Search events by title, organizer, or venue..."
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
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Fixed Tabs Section */}
      <div className="management-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          <span className="tab-icon">📋</span>
          All Events
          <span className="tab-count">{getEventsCount('all')}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'approved' ? 'active' : ''}`}
          onClick={() => setActiveTab('approved')}
        >
          <span className="tab-icon">✅</span>
          Approved
          <span className="tab-count">{getEventsCount('approved')}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'waiting' ? 'active' : ''}`}
          onClick={() => setActiveTab('waiting')}
        >
          <span className="tab-icon">⏳</span>
          Waiting
          <span className="tab-count">{getEventsCount('waiting')}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'rejected' ? 'active' : ''}`}
          onClick={() => setActiveTab('rejected')}
        >
          <span className="tab-icon">❌</span>
          Rejected
          <span className="tab-count">{getEventsCount('rejected')}</span>
        </button>
      </div>

      {/* Events Section */}
      <div className="management-content">
        <div className="events-section">
          <div className="section-header">
            <h2>
              {activeTab === 'all' ? 'All Events' : 
               activeTab === 'approved' ? 'Approved Events' :
               activeTab === 'waiting' ? 'Events Waiting Approval' : 'Rejected Events'}
            </h2>
            <div className="results-info">
              <span className="results-count">{filteredEvents.length} events found</span>
              {isSearching && searchTerm && (
                <span className="search-indicator">
                  Searching for: "{searchTerm}"
                </span>
              )}
            </div>
          </div>
          
          <div className="events-grid">
            {filteredEvents.map(renderEventCard)}
          </div>
          
          {filteredEvents.length === 0 && (
            <div className="no-events">
              <div className="no-events-icon">📅</div>
              <h3>
                {isSearching && searchTerm 
                  ? `No events found matching "${searchTerm}"` 
                  : `No ${activeTab} events available`
                }
              </h3>
              <p>
                {isSearching && searchTerm 
                  ? 'Try adjusting your search terms' 
                  : 'There are currently no events in this category'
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

      {renderEventDetails()}
      {isSidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

      {/* Guidelines Modal */}
      {showGuidelinesModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Event Guidelines</h3>
              <button className="close-modal" onClick={() => setShowGuidelinesModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="guidelines-list">
                <div className="guideline-item">
                  <h4>📊 Maximum Participants</h4>
                  <p>Events cannot exceed 500 participants without special approval</p>
                </div>
                <div className="guideline-item">
                  <h4>⏰ Registration Deadlines</h4>
                  <p>Registration must close at least 5 days before the event date</p>
                </div>
                <div className="guideline-item">
                  <h4>🏟️ Venue Restrictions</h4>
                  <p>Check venue availability and capacity before finalizing</p>
                </div>
                <div className="guideline-item">
                  <h4>Budget Limits</h4>
                  <p>Events must stay within allocated budget limits</p>
                </div>
                <div className="guideline-item">
                  <h4>Documentation</h4>
                  <p>Complete all required documentation 2 weeks before the event</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventManagement;