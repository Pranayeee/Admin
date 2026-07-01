import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import UserManagement from './components/UserManagement.jsx';
import EventManagement from './components/EventManagement.jsx';
import ClubsDepartments from './components/ClubsDepartments.jsx';
import PostEvent_Engagement from './components/Post-Event Engagement.jsx';
import AnnouncementPage from './components/AnnouncementPage.jsx';
import CertificatesAchievements from "./components/CertificatesAchievements.jsx"
import Notifcations from "./components/Notifications.jsx"
import "./App.css"

function App() {
  const [activeComponent, setActiveComponent] = useState('dashboard');

  const renderComponent = () => {
    switch(activeComponent) {
      case 'dashboard':
        return <Dashboard />;
      case 'userManagement':
        return <UserManagement />;
      case 'eventManagement':
        return <EventManagement />;
      case 'clubsDepartments':
        return <ClubsDepartments />;
      case 'PostEvent_Engagement':
        return <PostEvent_Engagement />;
      case 'AnnouncementPage':
        return <AnnouncementPage />;
      case 'CertificatesAchievements':
        return <CertificatesAchievements />;
      case 'Notifications':
        return <Notifcations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="App">
      <Navbar 
        activeComponent={activeComponent} 
        setActiveComponent={setActiveComponent} 
      />
      <main className="main-content">
        {renderComponent()}
      </main>
    </div>
  );
}

export default App;