import React, { useState, useEffect } from "react";
import "./PrioritySettings.css";

export default function PrioritySettings({ onTimeChange, initialTimes }) {
  const [priorityTimes, setPriorityTimes] = useState(
    initialTimes || {
      high: 2,    // hours
      medium: 6,  // hours
      low: 12     // hours
    }
  );
  const [editing, setEditing] = useState(false);
  const [tempTimes, setTempTimes] = useState({ ...priorityTimes });

  // Notify parent when times change
  useEffect(() => {
    if (onTimeChange) {
      onTimeChange(priorityTimes);
    }
  }, [priorityTimes, onTimeChange]);

  const handleEditClick = () => {
    setTempTimes({ ...priorityTimes });
    setEditing(true);
  };

  const handleSave = () => {
    setPriorityTimes({ ...tempTimes });
    setEditing(false);
  };

  const handleCancel = () => {
    setEditing(false);
  };

  const handleInputChange = (priority, value) => {
    const numValue = parseInt(value) || 0;
    setTempTimes(prev => ({
      ...prev,
      [priority.toLowerCase()]: numValue
    }));
  };

  const updatePriorityTime = (priority, hours) => {
    if (hours < 1 || hours > 24) {
      alert("Please enter a value between 1 and 24 hours");
      return;
    }
    
    setPriorityTimes(prev => ({
      ...prev,
      [priority.toLowerCase()]: hours
    }));
  };

  // Missing return statement content - here's the complete JSX
  return (
    <div className="priority-settings">
      <div className="section-header">
        <h3>Priority Time Settings</h3>
        {!editing && (
          <button onClick={handleEditClick} className="edit-btn">
            Edit Times
          </button>
        )}
      </div>
      
      {editing ? (
        <div className="edit-form">
          <div className="priority-time-edit">
            <label htmlFor="high-priority">High Priority</label>
            <div className="time-input-container">
              <input
                id="high-priority"
                type="number"
                min="1"
                max="24"
                value={tempTimes.high}
                onChange={(e) => handleInputChange('high', e.target.value)}
                className="time-input"
                placeholder="Enter hours"
              />
              <span className="time-input-suffix">hours</span>
            </div>
            <div className="input-helper">Enter time in hours (1-24)</div>
          </div>
          
          <div className="priority-time-edit">
            <label htmlFor="medium-priority">Medium Priority</label>
            <div className="time-input-container">
              <input
                id="medium-priority"
                type="number"
                min="1"
                max="24"
                value={tempTimes.medium}
                onChange={(e) => handleInputChange('medium', e.target.value)}
                className="time-input"
                placeholder="Enter hours"
              />
              <span className="time-input-suffix">hours</span>
            </div>
            <div className="input-helper">Enter time in hours (1-24)</div>
          </div>
          
          <div className="priority-time-edit">
            <label htmlFor="low-priority">Low Priority</label>
            <div className="time-input-container">
              <input
                id="low-priority"
                type="number"
                min="1"
                max="24"
                value={tempTimes.low}
                onChange={(e) => handleInputChange('low', e.target.value)}
                className="time-input"
                placeholder="Enter hours"
              />
              <span className="time-input-suffix">hours</span>
            </div>
            <div className="input-helper">Enter time in hours (1-24)</div>
          </div>
          
          <div className="form-actions">
            <button onClick={handleSave} className="save-btn">
              Save Changes
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="priority-times-display">
          <div className="priority-time-item">
            <span className="priority-label high">High Priority</span>
            <span className="time-value">{priorityTimes.high} hours</span>
            <button 
              onClick={() => updatePriorityTime('high', priorityTimes.high + 1)}
              className="time-adjust-btn"
              title="Increase by 1 hour"
            >
              +
            </button>
            <button 
              onClick={() => updatePriorityTime('high', Math.max(1, priorityTimes.high - 1))}
              className="time-adjust-btn"
              title="Decrease by 1 hour"
            >
              -
            </button>
          </div>
          
          <div className="priority-time-item">
            <span className="priority-label medium">Medium Priority</span>
            <span className="time-value">{priorityTimes.medium} hours</span>
            <button 
              onClick={() => updatePriorityTime('medium', priorityTimes.medium + 1)}
              className="time-adjust-btn"
              title="Increase by 1 hour"
            >
              +
            </button>
            <button 
              onClick={() => updatePriorityTime('medium', Math.max(1, priorityTimes.medium - 1))}
              className="time-adjust-btn"
              title="Decrease by 1 hour"
            >
              -
            </button>
          </div>
          
          <div className="priority-time-item">
            <span className="priority-label low">Low Priority</span>
            <span className="time-value">{priorityTimes.low} hours</span>
            <button 
              onClick={() => updatePriorityTime('low', priorityTimes.low + 1)}
              className="time-adjust-btn"
              title="Increase by 1 hour"
            >
              +
            </button>
            <button 
              onClick={() => updatePriorityTime('low', Math.max(1, priorityTimes.low - 1))}
              className="time-adjust-btn"
              title="Decrease by 1 hour"
            >
              -
            </button>
          </div>
        </div>
      )}
    </div>
  );
}