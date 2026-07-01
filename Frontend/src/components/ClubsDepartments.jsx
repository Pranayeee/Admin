import React, { useState, useEffect, useRef } from 'react';
import '../css/ClubsDepartment.css';

const ClubsDepartments = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeSection, setActiveSection] = useState('events');
  const [searchTerm, setSearchTerm] = useState('');
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [blockReason, setBlockReason] = useState('');
  const [blockedItems, setBlockedItems] = useState([]);
  const carouselRef = useRef(null);

 const upcomingEvents = [
    {
      id: 1,
      title: "Tech Conference 2023",
      date: "2023-12-15",
      time: "9:00 AM - 5:00 PM",
      location: "Convention Center, Downtown",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Conference",
    },
    {
      id: 2,
      title: "Music Festival",
      date: "2023-12-20",
      time: "6:00 PM - 11:00 PM",
      location: "Central Park Amphitheater",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Music",
    },
    {
      id: 3,
      title: "Business Networking",
      date: "2023-12-22",
      time: "7:00 PM - 9:00 PM",
      location: "Grand Hotel Ballroom",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Networking",
    },
    {
      id: 4,
      title: "Art Exhibition Opening",
      date: "2023-12-25",
      time: "5:00 PM - 8:00 PM",
      location: "Modern Art Museum",
      image: "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Art",
    },
    {
      id: 5,
      title: "Charity Gala Dinner",
      date: "2023-12-28",
      time: "7:30 PM - 11:00 PM",
      location: "Luxury Resort & Spa",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Charity",
    },
    {
      id: 6,
      title: "Startup Pitch Competition",
      date: "2024-01-05",
      time: "10:00 AM - 4:00 PM",
      location: "Innovation Hub",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Business",
    }
  ];

  // Clubs and Committees Data
  const clubs = [
    {
      id: 'sports',
      name: 'Sports Committee',
      description: 'All sports related events and activities',
      eventsCount: 12,
      color: '#FF6B6B',
      events: [
        { id: 1, title: 'Annual Sports Day', date: '2023-12-20', participants: 200 },
        { id: 2, title: 'Basketball Tournament', date: '2023-12-25', participants: 50 },
        { id: 3, title: 'Cricket League', date: '2024-01-05', participants: 150 }
      ]
    },
    {
      id: 'arts',
      name: 'Arts & Culture',
      description: 'Cultural events, art exhibitions, performances',
      eventsCount: 8,
      color: '#4ECDC4',
      events: [
        { id: 1, title: 'Art Exhibition', date: '2023-12-18', participants: 80 },
        { id: 2, title: 'Dance Competition', date: '2023-12-22', participants: 60 }
      ]
    },
    {
      id: 'technical',
      name: 'Technical Club',
      description: 'Tech workshops, hackathons, coding events',
      eventsCount: 15,
      color: '#45B7D1',
      events: [
        { id: 1, title: 'Hackathon 2023', date: '2023-12-28', participants: 100 },
        { id: 2, title: 'Web Dev Workshop', date: '2024-01-08', participants: 75 }
      ]
    },
    {
      id: 'literary',
      name: 'Literary Committee',
      description: 'Debates, poetry, writing competitions',
      eventsCount: 6,
      color: '#96CEB4',
      events: [
        { id: 1, title: 'Poetry Slam', date: '2023-12-19', participants: 40 },
        { id: 2, title: 'Debate Competition', date: '2024-01-02', participants: 30 }
      ]
    }
  ];

  const departments = [
    {
      id: 'computer-science',
      name: 'Computer Science',
      description: 'Department of Computer Science and Engineering',
      eventsCount: 25,
      color: '#FF9FF3',
      head: 'Dr. Sarah Johnson',
      events: [
        { id: 1, title: 'AI Conference', date: '2023-12-20', type: 'Conference' },
        { id: 2, title: 'Programming Contest', date: '2023-12-28', type: 'Competition' }
      ]
    },
    {
      id: 'mechanical',
      name: 'Mechanical Engineering',
      description: 'Department of Mechanical Engineering',
      eventsCount: 18,
      color: '#F368E0',
      head: 'Dr. Michael Brown',
      events: [
        { id: 1, title: 'Robotics Workshop', date: '2023-12-22', type: 'Workshop' },
        { id: 2, title: 'Auto Expo', date: '2024-01-05', type: 'Exhibition' }
      ]
    },
    {
      id: 'electrical',
      name: 'Electrical Engineering',
      description: 'Department of Electrical Engineering',
      eventsCount: 14,
      color: '#FF9F43',
      head: 'Dr. Emily Davis',
      events: [
        { id: 1, title: 'Circuit Design', date: '2023-12-25', type: 'Workshop' },
        { id: 2, title: 'Power Systems', date: '2024-01-10', type: 'Seminar' }
      ]
    },
    {
      id: 'civil',
      name: 'Civil Engineering',
      description: 'Department of Civil Engineering',
      eventsCount: 12,
      color: '#10AC84',
      head: 'Dr. Robert Wilson',
      events: [
        { id: 1, title: 'Construction Tech', date: '2023-12-30', type: 'Seminar' },
        { id: 2, title: 'Bridge Design', date: '2024-01-12', type: 'Competition' }
      ]
    },
    {
      id: 'biomed',
      name: 'Biomedical Engineering',
      description: 'Department of Biomedical Engineering',
      eventsCount: 15,
      color: '#10AC84',
      head: 'Dr. Vetal',
      events: [
        { id: 1, title: 'CPR Workshop', date: '2023-12-30', type: 'Workshop' },
        { id: 2, title: 'Medical Imaging', date: '2025-01-12', type: 'Workshop' }
      ]
    }
  ];

  // Auto-play functionality (same as before)
  useEffect(() => {
    let interval;
    if (isAutoPlaying && activeSection === 'events') {
      interval = setInterval(() => {
        goToNext();
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, activeSection]);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === upcomingEvents.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? upcomingEvents.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getVisibleCards = () => {
    const cards = [];
    const totalCards = upcomingEvents.length;
    
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + totalCards) % totalCards;
      cards.push({
        ...upcomingEvents[index],
        position: i,
        isActive: i === 0
      });
    }
    
    return cards;
  };

  const filteredClubs = clubs.filter(item =>
    (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
    !blockedItems.includes(item.id)
  );

  const filteredDepartments = departments.filter(item =>
    (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
    !blockedItems.includes(item.id)
  );

  // Block functionality
  const handleBlockClick = (item, type) => {
    setSelectedItem({ ...item, type });
    setShowBlockModal(true);
  };

  const handleConfirmBlock = () => {
    if (selectedItem && blockReason.trim()) {
      setBlockedItems([...blockedItems, selectedItem.id]);
      console.log(`Blocked ${selectedItem.type}: ${selectedItem.name}`);
      console.log(`Reason: ${blockReason}`);
      console.log(`Notification sent to ${selectedItem.name}`);
      
      setShowBlockModal(false);
      setBlockReason('');
      setSelectedItem(null);
    }
  };

  const handleUnblock = (itemId) => {
    setBlockedItems(blockedItems.filter(id => id !== itemId));
  };

  const isBlocked = (itemId) => {
    return blockedItems.includes(itemId);
  };

  const handleClubClick = (clubId) => {
    if (!isBlocked(clubId)) {
      console.log('Navigating to club:', clubId);
    }
  };

  const handleDepartmentClick = (deptId) => {
    if (!isBlocked(deptId)) {
      console.log('Navigating to department:', deptId);
    }
  };

  return (
    <div className="clubs-departments-container">
      {/* Navigation Tabs */}
      <div className="section-navigation">
        <button 
          className={`nav-tab ${activeSection === 'events' ? 'active' : ''}`}
          onClick={() => setActiveSection('events')}
        >
          Upcoming Events
        </button>
        <button 
          className={`nav-tab ${activeSection === 'clubs' ? 'active' : ''}`}
          onClick={() => setActiveSection('clubs')}
        >
          
          Clubs & Committees
        </button>
        <button 
          className={`nav-tab ${activeSection === 'departments' ? 'active' : ''}`}
          onClick={() => setActiveSection('departments')}
        >
          
          Departments
        </button>
      </div>

      {/* Events Carousel Section */}
      {activeSection === 'events' && (
        <div className="events-carousel-container">
          <div className="carousel-header">
           
            
          </div>

          <div className="carousel-wrapper" ref={carouselRef}>
            <div className="carousel-track">
              {getVisibleCards().map((event) => (
                <div 
                  key={event.id}
                  className={`event-card ${event.isActive ? 'active' : ''} position-${event.position}`}
                >
                  <div className="card-image">
                    <img src={event.image} alt={event.title} />
                    <div className="card-badge">{event.category}</div>
                  </div>
                  
                  <div className="card-content">
                    <h3 className="event-title">{event.title}</h3>
                    <div className="event-meta">
                      <div className="meta-item">
                        
                        <span>{formatDate(event.date)}</span>
                      </div>
                      <div className="meta-item">
                        
                        <span>{event.time}</span>
                      </div>
                      <div className="meta-item">
                        
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    {event.isActive && (
                      <div className="card-actions">
                        <button className="btn btn-primary">
                        
                          View 
                        </button>
                        <button className="btn btn-secondary">
                          
                          Details
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-progress">
            <div 
              className="progress-bar" 
              style={{ 
                width: `${((currentIndex + 1) / upcomingEvents.length) * 100}%` 
              }}
            ></div>
          </div>

          <div className="carousel-dots">
            {upcomingEvents.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Clubs & Committees Section */}
      {activeSection === 'clubs' && (
        <div className="clubs-section">
          <div className="section-header">
            <h2>Clubs & Committees</h2>
            <div className="search-container">
              <div className="search-box">
                
                <input
                  type="text"
                  placeholder="Search clubs and committees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Blocked Items Section */}
          {blockedItems.filter(id => clubs.some(club => club.id === id)).length > 0 && (
            <div className="blocked-section">
              <h3>Blocked Clubs & Committees</h3>
              <div className="blocked-items">
                {clubs
                  .filter(club => blockedItems.includes(club.id))
                  .map(club => (
                    <div key={club.id} className="blocked-item">
                      <span>{club.name}</span>
                      <button 
                        className="unblock-btn"
                        onClick={() => handleUnblock(club.id)}
                      >
                        Unblock
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="clubs-grid">
            {filteredClubs.map(club => (
              <div 
                key={club.id} 
                className="club-card"
                onClick={() => handleClubClick(club.id)}
                style={{ borderLeft: `4px solid ${club.color}` }}
              >
                <div className="club-header">
                 
                  <div className="club-info">
                    <h3>{club.name}</h3>
                    <span className="events-count">{club.eventsCount} events</span>
                  </div>
                  <button 
                    className="block-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBlockClick(club, 'club');
                    }}
                    title="Block this club"
                  >
                    
                    Block
                  </button>
                </div>
                <p className="club-description">{club.description}</p>
                <div className="club-events">
                  {club.events.slice(0, 2).map(event => (
                    <div key={event.id} className="club-event-item">
                      <span className="event-title">{event.title}</span>
                      <span className="event-date">{formatDate(event.date)}</span>
                    </div>
                  ))}
                </div>
                <button className="view-events-btn">
                  View All Events <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Departments Section */}
      {activeSection === 'departments' && (
        <div className="departments-section">
          <div className="section-header">
            <h2>Departments</h2>
            <div className="search-container">
              <div className="search-box">
                
                <input
                  type="text"
                  placeholder="Search departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Blocked Items Section */}
          {blockedItems.filter(id => departments.some(dept => dept.id === id)).length > 0 && (
            <div className="blocked-section">
              <h3>🚫 Blocked Departments</h3>
              <div className="blocked-items">
                {departments
                  .filter(dept => blockedItems.includes(dept.id))
                  .map(dept => (
                    <div key={dept.id} className="blocked-item">
                      <span>{dept.name}</span>
                      <button 
                        className="unblock-btn"
                        onClick={() => handleUnblock(dept.id)}
                      >
                        Unblock
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="departments-grid">
            {filteredDepartments.map(dept => (
              <div 
                key={dept.id} 
                className="department-card"
                onClick={() => handleDepartmentClick(dept.id)}
                style={{ borderLeft: `4px solid ${dept.color}` }}
              >
                <div className="department-header">
                  
                  <div className="dept-info">
                    <h3>{dept.name}</h3>
                    <span className="events-count">{dept.eventsCount} events</span>
                  </div>
                  <button 
                    className="block-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBlockClick(dept, 'department');
                    }}
                    title="Block this department"
                  >
                    
                    Block
                  </button>
                </div>
                <p className="dept-description">{dept.description}</p>
                <div className="dept-details">
                  <div className="dept-detail">
                    
                    <span>Head: {dept.head}</span>
                  </div>
                </div>
                <div className="dept-events">
                  {dept.events.slice(0, 2).map(event => (
                    <div key={event.id} className="dept-event-item">
                      <span className="event-title">{event.title}</span>
                      <span className="event-type">{event.type}</span>
                    </div>
                  ))}
                </div>
                <button className="view-events-btn">
                  View Department Events <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Block Modal */}
      {showBlockModal && (
        <div className="modal-overlay">
          <div className="modal-content block-modal">
            <div className="modal-header">
              <h3>Block {selectedItem?.type}</h3>
              <button 
                className="close-modal" 
                onClick={() => {
                  setShowBlockModal(false);
                  setBlockReason('');
                  setSelectedItem(null);
                }}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="block-warning">
                <span>⚠️</span>
                <p>You are about to block <strong>{selectedItem?.name}</strong>. This will:</p>
                <ul>
                  <li>Hide this {selectedItem?.type} from the main view</li>
                  <li>Prevent new event creation</li>
                  <li>Send a notification to the {selectedItem?.type}</li>
                </ul>
              </div>
              
              <div className="reason-input">
                <label htmlFor="blockReason">Reason for blocking:</label>
                <textarea
                  id="blockReason"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  placeholder="Please provide a reason for blocking this item..."
                  rows="4"
                />
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setShowBlockModal(false);
                  setBlockReason('');
                  setSelectedItem(null);
                }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger"
                onClick={handleConfirmBlock}
                disabled={!blockReason.trim()}
              >
                <span></span>
                Block {selectedItem?.type}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubsDepartments;