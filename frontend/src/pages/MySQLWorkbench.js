import React, { useState } from "react";
import "./MySQLWorkbench.css";

export default function MySQLWorkbench() {
  const [activeTab, setActiveTab] = useState("query1");
  const [queryText, setQueryText] = useState(`SELECT * FROM Players LIMIT 100;`);
  const [queryHistory, setQueryHistory] = useState([
    { id: 1, time: "21:00:50", action: "USE GamingTournamentDB" },
    { id: 2, time: "21:01:05", action: "SELECT DISTINCT country FROM Players LIMIT 0, 1000" },
    { id: 3, time: "21:02:45", action: "SELECT * FROM matches WHERE winner_id IS NULL LIMIT 0, 1000" },
    { id: 4, time: "21:03:03", action: "SELECT * FROM matches WHERE winner_id IS NOT NULL LIMIT 0, 1000" },
    { id: 5, time: "21:05:43", action: "SELECT CURRENT_TIMESTAMP AS current_timestamp" },
    { id: 6, time: "21:10:56", action: "SELECT CURRENT_TIMESTAMP AS current_time" },
    { id: 7, time: "21:11:54", action: "SELECT CURRENT_TIMESTAMP AS current_datetime LIMIT 0, 1000" },
    { id: 8, time: "21:15:59", action: "REVOKE ALL PRIVILEGES ON GamingTournamentDB.* FROM 'tournament_viewer'@'localhost'" },
  ]);

  const schemas = [
    "course",
    "course_registration", 
    "gamingtournamentdb",
    "sakila",
    "ss",
    "ssa",
    "ssm",
    "sss",
    "sys",
    "world"
  ];

  const queries = [
    "SQL File 4*",
    "SQL File 5*", 
    "SQL File 6*",
    "SQL File 7*",
    "SQL File 8*"
  ];

  const privileges = [
    "CREATE USER 'tournament_viewer'@'localhost' IDENTIFIED BY 'viewer123';",
    "GRANT ALL PRIVILEGES ON GamingTournamentDB.* TO 'tournament_admin'@'localhost';",
    "GRANT SELECT ON GamingTournamentDB.* TO 'tournament_viewer'@'localhost';",
    "GRANT SELECT, INSERT, UPDATE ON GamingTournamentDB.Players TO 'tournament_viewer'@'localhost';",
    "GRANT SELECT, INSERT ON GamingTournamentDB.Matches TO 'tournament_admin'@'localhost' WITH GRANT OPTION;",
    "REVOKE ALL PRIVILEGES ON GamingTournamentDB.* FROM 'tournament_viewer'@'localhost';",
    "ALTER USER 'tournament_admin'@'localhost' IDENTIFIED BY 'new_password123';"
  ];

  const executeQuery = () => {
    if (!queryText.trim()) return;
    
    const newQuery = {
      id: queryHistory.length + 1,
      time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      action: queryText.trim()
    };
    
    setQueryHistory([newQuery, ...queryHistory]);
    alert(`Query executed: ${queryText}`);
  };

  const clearQuery = () => {
    setQueryText("");
  };

  return (
    <div className="mysql-workbench">
      {/* Header */}
      <div className="workbench-header">
        <div className="header-left">
          <h1>MySQL Workbench</h1>
        </div>
        <div className="header-right">
          <div className="weather-info">
            <span className="temp">24°C</span>
            <span className="weather">Partly cloudy</span>
          </div>
        </div>
      </div>

      <div className="workbench-container">
        {/* Menu Bar */}
        <div className="menu-bar">
          <div className="menu-items">
            <span className="menu-item">File</span>
            <span className="menu-item">Edit</span>
            <span className="menu-item">View</span>
            <span className="menu-item">Query</span>
            <span className="menu-item">Database</span>
            <span className="menu-item">Server</span>
            <span className="menu-item">Tools</span>
            <span className="menu-item">Scripting</span>
            <span className="menu-item">Help</span>
          </div>
          <div className="instance-info">
            <strong>Local instance MySQL80</strong>
          </div>
        </div>

        <div className="main-content">
          {/* Left Panel - Navigator */}
          <div className="left-panel">
            <div className="panel-header">
              <h3>Navigator</h3>
              <span className="filter-label">Filter objects</span>
            </div>
            
            <div className="schemas-section">
              <h4>SCHEMAS</h4>
              <div className="schema-list">
                {schemas.map((schema, index) => (
                  <div key={index} className="schema-item">
                    <span className="schema-icon">📁</span>
                    <span className="schema-name">{schema}</span>
                    {schema === "gamingtournamentdb" && (
                      <div className="schema-children">
                        <div className="schema-child">Tables</div>
                        <div className="schema-child">Views</div>
                        <div className="schema-child">Stored Procedures</div>
                        <div className="schema-child">Functions</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Panel - Query Editor */}
          <div className="center-panel">
            {/* Query Tabs */}
            <div className="query-tabs">
              <button 
                className={`query-tab ${activeTab === "query1" ? "active" : ""}`}
                onClick={() => setActiveTab("query1")}
              >
                Query 1
              </button>
              <button 
                className={`query-tab ${activeTab === "project" ? "active" : ""}`}
                onClick={() => setActiveTab("project")}
              >
                project
              </button>
              {queries.map((query, index) => (
                <button 
                  key={index}
                  className={`query-tab ${activeTab === `file${index}` ? "active" : ""}`}
                  onClick={() => setActiveTab(`file${index}`)}
                >
                  {query}
                </button>
              ))}
            </div>

            {/* Query Editor */}
            <div className="query-editor">
              <div className="editor-header">
                <span>SQL Query</span>
                <div className="editor-actions">
                  <span className="limit-label">Limit to 1000 rows</span>
                </div>
              </div>
              <textarea
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                className="query-textarea"
                placeholder="Enter SQL query here..."
                rows={10}
              />
              <div className="query-controls">
                <button onClick={executeQuery} className="execute-btn">
                  Execute (⚡)
                </button>
                <button onClick={clearQuery} className="clear-btn">
                  Clear
                </button>
              </div>
            </div>

            {/* Output Panel */}
            <div className="output-panel">
              <div className="output-header">
                <h4>Output</h4>
                <span className="error-message">Limit to 1000 rows</span>
              </div>
              <div className="output-table">
                <table>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queryHistory.map((query) => (
                      <tr key={query.id}>
                        <td className="time-cell">{query.time}</td>
                        <td className="action-cell">{query.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Panel - Privileges & Info */}
          <div className="right-panel">
            {/* Privileges Section */}
            <div className="privileges-section">
              <h4>Privileges Management</h4>
              <div className="privileges-list">
                <div className="privileges-header">
                  <strong>Table: CREATE USER 'tournament_viewer'@'localhost' IDENTIFIED BY 'viewer123';</strong>
                </div>
                <div className="privilege-category">
                  <h5>Grant all privileges</h5>
                  <div className="privilege-item">
                    GRANT ALL PRIVILEGES ON GamingTournamentDB.* TO 'tournament_admin'@'localhost';
                  </div>
                </div>
                <div className="privilege-category">
                  <h5>Grant specific privileges</h5>
                  <div className="privilege-item">
                    GRANT SELECT ON GamingTournamentDB.* TO 'tournament_viewer'@'localhost';
                  </div>
                  <div className="privilege-item">
                    GRANT SELECT, INSERT, UPDATE ON GamingTournamentDB.Players TO 'tournament_viewer'@'localhost';
                  </div>
                </div>
                <div className="privilege-category">
                  <h5>Grant with GRANT OPTION (can pass privileges to others)</h5>
                  <div className="privilege-item">
                    GRANT SELECT, INSERT ON GamingTournamentDB.Matches
                    TO 'tournament_admin'@'localhost' WITH GRANT OPTION;
                  </div>
                </div>
                <div className="privilege-category">
                  <h5>Revoke privileges</h5>
                  <div className="privilege-item">
                    REVOKE ALL PRIVILEGES ON GamingTournamentDB.* FROM 'tournament_viewer'@'localhost';
                  </div>
                </div>
                <div className="privilege-category">
                  <h5>Change password</h5>
                  <div className="privilege-item">
                    ALTER USER 'tournament_admin'@'localhost' IDENTIFIED BY 'new_password123';
                  </div>
                </div>
              </div>
            </div>

            {/* Context Help */}
            <div className="context-help">
              <h4>Context Help</h4>
              <div className="snippets">
                <div className="snippet-item">SELECT * FROM</div>
                <div className="snippet-item">INSERT INTO</div>
                <div className="snippet-item">UPDATE SET</div>
                <div className="snippet-item">DELETE FROM</div>
                <div className="snippet-item">CREATE TABLE</div>
                <div className="snippet-item">ALTER TABLE</div>
              </div>
            </div>

            {/* Info Sections */}
            <div className="info-sections">
              <div className="info-section">
                <h4>Administration</h4>
                <div className="info-content">
                  <div className="info-item">Schemas</div>
                </div>
              </div>
              <div className="info-section">
                <h4>Information</h4>
                <div className="info-content">
                  <div className="info-item">No object selected</div>
                </div>
              </div>
              <div className="info-section">
                <h4>Object Info</h4>
                <div className="info-content">
                  <div className="info-item">Session</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">
          <span>Ready</span>
        </div>
        <div className="status-right">
          <span>MySQL Workbench 8.0</span>
        </div>
      </div>
    </div>
  );
}