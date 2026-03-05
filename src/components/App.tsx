import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ClientList } from "./ClientList";
// import { ActivityFeed } from "./ActivityFeed";  // TODO: uncomment when built

export function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 960, margin: "0 auto", padding: 24 }}>
        <header style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 16, marginBottom: 24 }}>
          <h1 style={{ margin: 0, fontSize: 24 }}>Advisor Dashboard</h1>
          <nav style={{ marginTop: 8, display: "flex", gap: 16 }}>
            <Link to="/">Clients</Link>
            <Link to="/activities">Activity Feed</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<ClientList />} />
          {/* TODO: Add activity feed route */}
          <Route path="/activities" element={<div>Activity Feed — not yet implemented</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
