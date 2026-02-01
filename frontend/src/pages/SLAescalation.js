import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SLAescalation.css";

export default function SLAescalation() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Initialize with the exact data from your screenshot
  useEffect(() => {
    const mockTickets = [
      {
        _id: "1",
        title: "Server CPU High Usage",
        description: "Server CPU is consistently above 90% usage",
        priority: "High",
        status: "Open",
        createdAt: new Date(Date.now() - (35 * 60000)), // Created 35 minutes ago
        slaHours: 2,
      },
      {
        _id: "2",
        title: "Database Connection Issue",
        description: "Application unable to connect to database",
        priority: "Medium",
        status: "In Progress",
        createdAt: new Date(Date.now() - (2 * 60 + 5) * 60000), // Created 2h5m ago
        slaHours: 6,
      },
      {
        _id: "3",
        title: "UI Responsive Fix",
        description: "Fix mobile responsiveness on dashboard",
        priority: "Low",
        status: "Pending",
        createdAt: new Date(Date.now() - (8 * 60 + 5) * 60000), // Created 8h5m ago
        slaHours: 12,
      },
    ];

    setTickets(mockTickets.map(prepareTicketData));
    setLoading(false);
  }, []);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setTickets(prev => prev.map(prepareTicketData));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Prepare ticket data with SLA calculations
  const prepareTicketData = (ticket) => {
    const createdAt = new Date(ticket.createdAt);
    const deadline = new Date(createdAt.getTime() + ticket.slaHours * 3600000);
    const now = currentTime;
    
    let remaining = deadline - now;
    if (remaining < 0) remaining = 0;
    
    const total = ticket.slaHours * 3600000;
    const elapsed = total - remaining;
    const percentage = Math.min(100, (elapsed / total) * 100);
    
    // Calculate time until breach in hours
    const timeUntilBreachHours = Math.ceil(remaining / 3600000);
    
    // Determine SLA status
    let slaStatus = "Safe";
    if (remaining <= 0) {
      slaStatus = "Breached";
    } else if (remaining <= 3600000) { // 1 hour or less
      slaStatus = "Critical";
    } else if (remaining <= 7200000) { // 2 hours or less
      slaStatus = "Warning";
    }
    
    // Format time for countdown display (HH:MM:SS)
    const formatCountdown = (ms) => {
      if (ms <= 0) return "00:00:00";
      const hours = Math.floor(ms / 3600000);
      const minutes = Math.floor((ms % 3600000) / 60000);
      const seconds = Math.floor((ms % 60000) / 1000);
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return {
      ...ticket,
      createdAt,
      deadline,
      remaining,
      elapsed,
      percentage,
      timeUntilBreachHours,
      slaStatus,
      countdownDisplay: formatCountdown(remaining),
      formattedCreatedAt: createdAt.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }) + ', ' + createdAt.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).toLowerCase(),
      formattedDeadline: deadline.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).toLowerCase(),
    };
  };

  // Action Handlers
  const handleViewDetails = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleMarkResolved = (ticketId) => {
    if (window.confirm("Are you sure you want to mark this ticket as resolved?")) {
      setTickets(prev => prev.map(ticket => 
        ticket._id === ticketId 
          ? { ...ticket, status: "Resolved" } 
          : ticket
      ));
      alert("Ticket marked as resolved!");
    }
  };

  const handleEscalate = (ticketId) => {
    if (window.confirm("Are you sure you want to escalate this ticket?")) {
      setTickets(prev => prev.map(ticket => 
        ticket._id === ticketId 
          ? { ...ticket, status: "Escalated" } 
          : ticket
      ));
      alert("Ticket escalated!");
    }
  };

  // Get progress bar color based on SLA status
  const getProgressColor = (status) => {
    switch(status) {
      case 'Breached': return '#ef4444'; // red
      case 'Critical': return '#f97316'; // orange
      case 'Warning': return '#eab308'; // yellow
      default: return '#22c55e'; // green
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Open': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Pending': return 'bg-purple-100 text-purple-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Escalated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get SLA status badge color
  const getSLAStatusColor = (status) => {
    switch(status) {
      case 'Safe': return 'bg-green-100 text-green-800';
      case 'Warning': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-orange-100 text-orange-800';
      case 'Breached': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Active Tickets with SLA Countdown
        </h1>
        <p className="text-gray-600">
          Current Time: {currentTime.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true 
          })}
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-gray-600">Loading tickets...</div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Ticket Details Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
              TICKET DETAILS
            </h2>
            <div className="space-y-6">
              {tickets.map((ticket) => (
                <div key={ticket._id} className="flex flex-col md:flex-row md:items-center justify-between border-b pb-4 last:border-0">
                  <div className="flex-1 mb-4 md:mb-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        ticket.priority === 'High' ? 'bg-red-500' :
                        ticket.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}></div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {ticket.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mt-1 ml-6">{ticket.description}</p>
                    <div className="flex flex-wrap gap-4 mt-2 ml-6 text-sm text-gray-500">
                      <div>
                        <span className="font-medium">Created:</span> {ticket.formattedCreatedAt}
                      </div>
                      <div>
                        <span className="font-medium">Deadline:</span> {ticket.formattedDeadline}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                    <button
                      onClick={() => handleViewDetails(ticket)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      View Details
                    </button>
                    {ticket.status !== 'Resolved' && ticket.status !== 'Escalated' && (
                      <button
                        onClick={() => handleMarkResolved(ticket._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Priority and SLA Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Priority Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                PRIORITY
              </h2>
              <div className="space-y-4">
                {['High', 'Medium', 'Low'].map((priority) => {
                  const priorityTickets = tickets.filter(t => t.priority === priority);
                  const slaHours = priority === 'High' ? 2 : priority === 'Medium' ? 6 : 12;
                  const hasActive = priorityTickets.some(t => t.status !== 'Resolved');
                  
                  return (
                    <div key={priority} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`font-semibold ${
                          priority === 'High' ? 'text-red-600' :
                          priority === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {priority}
                        </span>
                        <span className="text-sm text-gray-600">SLA: {slaHours} hours</span>
                      </div>
                      {hasActive ? (
                        priorityTickets
                          .filter(t => t.status !== 'Resolved')
                          .map(ticket => (
                            <div key={ticket._id} className="text-sm text-gray-600 mt-2">
                              <div>Time until breach: {ticket.timeUntilBreachHours}h</div>
                              <span className={`px-2 py-1 rounded text-xs ${getSLAStatusColor(ticket.slaStatus)}`}>
                                {ticket.slaStatus}
                              </span>
                            </div>
                          ))
                      ) : (
                        <div className="text-sm text-gray-500 italic">No active tickets</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SLA Countdown Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                SLA COUNTDOWN
              </h2>
              <div className="space-y-6">
                {tickets.filter(t => t.status !== 'Resolved').map((ticket) => (
                  <div key={ticket._id} className="border rounded-lg p-4">
                    <div className="text-2xl font-bold text-gray-800 mb-2 font-mono">
                      {ticket.countdownDisplay}
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">
                        Time until breach: {ticket.timeUntilBreachHours}h
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-600">
                          {Math.round(ticket.percentage)}% elapsed
                        </span>
                        <span className="mx-2">•</span>
                        <span className="text-gray-600">
                          {Math.round(100 - ticket.percentage)}% remaining
                        </span>
                      </div>
                      <div className="mt-3">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${ticket.percentage}%`,
                              backgroundColor: getProgressColor(ticket.slaStatus)
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSLAStatusColor(ticket.slaStatus)}`}>
                          {ticket.slaStatus}
                        </span>
                        {ticket.slaStatus === 'Critical' || ticket.slaStatus === 'Warning' ? (
                          <button
                            onClick={() => handleEscalate(ticket._id)}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                          >
                            Escalate
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                PROGRESS
              </h2>
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <div key={ticket._id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                        {ticket.status}
                      </span>
                      <div className="text-sm text-gray-600">
                        {ticket.priority} Priority
                      </div>
                    </div>
                    <h4 className="font-medium text-gray-800 mb-2">{ticket.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleViewDetails(ticket)}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors flex-1"
                      >
                        View Details
                      </button>
                      {ticket.status !== 'Resolved' && ticket.status !== 'Escalated' && (
                        <button
                          onClick={() => handleMarkResolved(ticket._id)}
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors flex-1"
                        >
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  Ticket Details
                </h3>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700">Title</h4>
                  <p className="text-gray-900">{selectedTicket.title}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Description</h4>
                  <p className="text-gray-600">{selectedTicket.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700">Priority</h4>
                    <span className={`px-2 py-1 rounded text-sm ${
                      selectedTicket.priority === 'High' ? 'bg-red-100 text-red-800' :
                      selectedTicket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedTicket.priority}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700">Status</h4>
                    <span className={`px-2 py-1 rounded text-sm ${getStatusColor(selectedTicket.status)}`}>
                      {selectedTicket.status}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">SLA Status</h4>
                  <span className={`px-2 py-1 rounded text-sm ${getSLAStatusColor(selectedTicket.slaStatus)}`}>
                    {selectedTicket.slaStatus}
                  </span>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Time Remaining</h4>
                  <p className="text-2xl font-bold text-gray-800 font-mono">
                    {selectedTicket.countdownDisplay}
                  </p>
                </div>
                
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600">
                    <strong>Created:</strong> {selectedTicket.formattedCreatedAt}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Deadline:</strong> {selectedTicket.formattedDeadline}
                  </p>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    if (selectedTicket.status !== 'Resolved') {
                      handleMarkResolved(selectedTicket._id);
                    }
                    setSelectedTicket(null);
                  }}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedTicket.status === 'Resolved' 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                  disabled={selectedTicket.status === 'Resolved'}
                >
                  Mark Resolved
                </button>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}