import React, { useState } from 'react';
import '../css/Announcements.css';

const AnnouncementPage = () => {
    const [announcements, setAnnouncements] = useState([
        {
            id: 1,
            title: "Annual Tech Fest 'CodeBlaze' Registration Open",
            content: "Registration for our flagship technical festival CodeBlaze is now open. Events include hackathons, coding competitions, and tech workshops.",
            eventDate: "2023-11-15",
            eventTime: "9:00 AM - 6:00 PM",
            venue: "Main Auditorium",
            category: "Technical",
            audience: "Everyone",
            date: "2023-10-15",
            author: "Event Committee"
        },
        {
            id: 2,
            title: "First Year Orientation Program",
            content: "Welcome event for all first year students. Get to know your campus, faculty, and fellow students.",
            eventDate: "2023-10-20",
            eventTime: "10:00 AM - 12:00 PM",
            venue: "University Hall",
            category: "Academic",
            audience: "First Year",
            date: "2023-10-10",
            author: "Student Affairs"
        },
        {
            id: 3,
            title: "Final Year Project Submission Guidelines",
            content: "Important guidelines and deadlines for final year project submissions. All final year students must attend.",
            eventDate: "2023-11-30",
            eventTime: "2:00 PM - 4:00 PM",
            venue: "Department Lab",
            category: "Academic",
            audience: "Final Year",
            date: "2023-10-05",
            author: "Academic Department"
        }
    ]);

    const [newAnnouncement, setNewAnnouncement] = useState({
        title: '',
        content: '',
        eventDate: '',
        eventTime: '',
        venue: '',
        category: 'Technical',
        audience: 'Everyone'
    });

    const [isFormVisible, setIsFormVisible] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewAnnouncement({
            ...newAnnouncement,
            [name]: value
        });
    };

    const handleAudienceChange = (audience) => {
        setNewAnnouncement({
            ...newAnnouncement,
            audience
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newAnnouncement.title.trim() === '' || newAnnouncement.content.trim() === '') {
            alert('Please fill in title and content fields.');
            return;
        }

        const announcement = {
            id: announcements.length + 1,
            title: newAnnouncement.title,
            content: newAnnouncement.content,
            eventDate: newAnnouncement.eventDate,
            eventTime: newAnnouncement.eventTime,
            venue: newAnnouncement.venue,
            category: newAnnouncement.category,
            audience: newAnnouncement.audience,
            date: new Date().toISOString().split('T')[0],
            author: 'Admin'
        };

        setAnnouncements([announcement, ...announcements]);
        setNewAnnouncement({
            title: '',
            content: '',
            eventDate: '',
            eventTime: '',
            venue: '',
            category: 'Technical',
            audience: 'Everyone'
        });
        setIsFormVisible(false);
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getCategoryColor = (category) => {
        const colors = {
            'Technical': '#3b82f6',
            'Cultural': '#8b5cf6',
            'Sports': '#10b981',
            'Academic': '#f59e0b',
            'Workshop': '#ef4444'
        };
        return colors[category] || '#6b7280';
    };

    const getAudienceIcon = (audience) => {
        const icons = {
            'Everyone': '👥',
            'First Year': '🎓',
            'Second Year': '📚',
            'Third Year': '⚡',
            'Final Year': '🎯',
            'Faculty': '👨‍🏫'
        };
        return icons[audience] || '👥';
    };

    return (
        <div className="announcements-page">
            <header className="announcements-header">
                
            </header>
            
            <div className="announcements-container">
                <div className="page-header">
                    <h2>Event Announcements</h2>
                    <button 
                        className="btn btn-primary create-btn"
                        onClick={() => setIsFormVisible(!isFormVisible)}
                    >
                        {isFormVisible ? '✕ Cancel' : '＋ New Event Announcement'}
                    </button>
                </div>
                
                {isFormVisible && (
                    <div className="create-announcement-form">
                        <h3>Create New Event Announcement</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="title">Event Title *</label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        value={newAnnouncement.title}
                                        onChange={handleInputChange}
                                        placeholder="Enter event title"
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="category">Event Category</label>
                                    <select
                                        id="category"
                                        name="category"
                                        value={newAnnouncement.category}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Technical">Technical</option>
                                        <option value="Cultural">Cultural</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Workshop">Workshop</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="eventDate">Event Date</label>
                                    <input
                                        type="date"
                                        id="eventDate"
                                        name="eventDate"
                                        value={newAnnouncement.eventDate}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="eventTime">Event Time</label>
                                    <input
                                        type="text"
                                        id="eventTime"
                                        name="eventTime"
                                        value={newAnnouncement.eventTime}
                                        onChange={handleInputChange}
                                        placeholder="e.g., 2:00 PM - 4:00 PM"
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="venue">Venue</label>
                                    <input
                                        type="text"
                                        id="venue"
                                        name="venue"
                                        value={newAnnouncement.venue}
                                        onChange={handleInputChange}
                                        placeholder="Enter venue"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label>Target Audience</label>
                                <div className="audience-options">
                                    {['Everyone', 'First Year', 'Second Year', 'Third Year', 'Final Year', 'Faculty'].map(audience => (
                                        <div key={audience} className="audience-option">
                                            <input
                                                type="radio"
                                                id={`audience-${audience}`}
                                                name="audience"
                                                value={audience}
                                                checked={newAnnouncement.audience === audience}
                                                onChange={() => handleAudienceChange(audience)}
                                            />
                                            <label htmlFor={`audience-${audience}`}>
                                                {getAudienceIcon(audience)} {audience}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="content">Event Details *</label>
                                <textarea
                                    id="content"
                                    name="content"
                                    value={newAnnouncement.content}
                                    onChange={handleInputChange}
                                    placeholder="Describe the event, requirements, registration details, etc."
                                    rows="4"
                                ></textarea>
                            </div>
                            
                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">
                                    📢 Publish Event Announcement
                                </button>
                            </div>
                        </form>
                    </div>
                )}
                
                <div className="announcements-list">
                    {announcements.length > 0 ? (
                        announcements.map(announcement => (
                            <div 
                                key={announcement.id} 
                                className="announcement-item"
                                style={{ 
                                    '--category-color': getCategoryColor(announcement.category),
                                    borderLeftColor: getCategoryColor(announcement.category)
                                }}
                            >
                                <div className="announcement-header">
                                    <div className="category-badge" style={{backgroundColor: getCategoryColor(announcement.category)}}>
                                        {announcement.category}
                                    </div>
                                    <div className="announcement-date">{formatDate(announcement.date)}</div>
                                </div>
                                
                                <div className="announcement-title">{announcement.title}</div>
                                <div className="announcement-content">{announcement.content}</div>
                                
                                <div className="event-details">
                                    {announcement.eventDate && (
                                        <div className="event-detail">
                                            <span className="detail-label">Date:</span>
                                            <span>{formatDate(announcement.eventDate)}</span>
                                        </div>
                                    )}
                                    {announcement.eventTime && (
                                        <div className="event-detail">
                                            <span className="detail-label">Time:</span>
                                            <span>{announcement.eventTime}</span>
                                        </div>
                                    )}
                                    {announcement.venue && (
                                        <div className="event-detail">
                                            <span className="detail-label">Venue:</span>
                                            <span>{announcement.venue}</span>
                                        </div>
                                    )}
                                    <div className="event-detail">
                                        <span className="detail-label">For:</span>
                                        <span>
                                            {announcement.audience}
                                            <span className="audience-badge">
                                                {getAudienceIcon(announcement.audience)}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="announcement-footer">
                                    <span className="author">By: {announcement.author}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">
                            <h3>No Event Announcements Yet</h3>
                            <p>Create your first event announcement to get started.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnnouncementPage;