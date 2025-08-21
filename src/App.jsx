// src/App.js
import React from 'react';
import './App.css';
import Header from './components/Header';
import TaskManager from './components/TaskManager';
import StatusBar from './components/StatusBar'; 

function App() {
  return (
    <div className="app">
      <StatusBar /> 
      <Header />
      <TaskManager />
    </div>
  );
}

export default App;
