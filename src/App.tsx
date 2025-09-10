import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ExpertDialogues from './components/ExpertDialogues';
import ExpertChatInterface from './components/ExpertChatInterface';
import VoiceCallInterface from './components/VoiceCallInterface';

function AppContent() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <Routes>
        <Route 
          path="/" 
          element={<ExpertDialogues />} 
        />
        <Route
          path="/expert/:expertId"
          element={<ExpertChatInterface setIsSidebarCollapsed={setIsSidebarCollapsed} />}
        />
        <Route
          path="/expert/:expertId/call"
          element={<VoiceCallInterface />}
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;