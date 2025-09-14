import React from 'react';
import Dashboard from './Dashboard.jsx';
import Header from './components/Header.jsx';

export default function App(){
  return (
    <div className="app">
            <Header />
      <header className="app-header">
        <h2>Employee Dashboard</h2>
      </header>
      <main className="app-main">
        <div className="card">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}
