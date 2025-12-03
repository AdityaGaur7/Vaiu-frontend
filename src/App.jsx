import React from 'react';
import VoiceAgent from './components/VoiceAgent';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Restaurant Booking AI</h1>
      </header>
      <main>
        <VoiceAgent />
      </main>
    </div>
  );
}

export default App;
