import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Activity, 
  User, 
  Lock, 
  AlertTriangle, 
  Search, 
  Eye, 
  FileText,
  Clock,
  ShieldAlert,
  Database
} from 'lucide-react';

// --- MOCK DATA ---
const INITIAL_PATIENTS = [
  { id: '101', name: 'John Doe', condition: 'Hypertension', medication: 'Lisinopril', classification: 'Sensitive' },
  { id: '102', name: 'Jane Smith', condition: 'Type 2 Diabetes', medication: 'Metformin', classification: 'Highly Sensitive' },
  { id: '103', name: 'Robert Brown', condition: 'Asthma', medication: 'Albuterol', classification: 'Standard' },
  { id: '104', name: 'Maria Garcia', condition: 'Anxiety', medication: 'Sertraline', classification: 'Highly Sensitive' },
  { id: '105', name: 'William Wilson', condition: 'Arthritis', medication: 'Ibuprofen', classification: 'Standard' },
];

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login'); // login, dashboard, logs
  const [logs, setLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewedRecords, setViewedRecords] = useState([]);
  const [securityAlerts, setSecurityAlerts] = useState([]);

  // --- IDENTITY & ACCESS MANAGEMENT LOGIC ---
  const users = [
    { id: 'u1', name: 'Dr. Alice', role: 'Doctor', department: 'Cardiology', email: 'alice@hospital.com' },
    { id: 'u2', name: 'Bob (Staff)', role: 'Receptionist', department: 'Admin', email: 'bob@hospital.com' },
    { id: 'u3', name: 'Eve (Intruder)', role: 'Guest', department: 'Unknown', email: 'eve@hacker.com' },
  ];

  const handleLogin = (user) => {
    setCurrentUser(user);
    setView('dashboard');
    addLog(user, 'LOGIN', 'User authenticated to system');
  };

  const handleLogout = () => {
    addLog(currentUser, 'LOGOUT', 'User logged out');
    setCurrentUser(null);
    setView('login');
    setSecurityAlerts([]);
    setViewedRecords([]);
  };

  // --- AUDIT TRAIL LOGIC ---
  const addLog = (user, action, details, classification = 'System') => {
    const newLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      user: user.name,
      role: user.role,
      action,
      details,
      classification,
      isAlert: false
    };

    setLogs(prev => [newLog, ...prev]);

    // Anomaly Detection: Check if too many sensitive records viewed
    if (action === 'VIEW_RECORD' && classification === 'Highly Sensitive') {
      const now = Date.now();
      const recentViews = [...viewedRecords, now].filter(t => now - t < 60000); // last 60 seconds
      setViewedRecords(recentViews);

      if (recentViews.length > 3) {
        const alert = {
          id: Date.now(),
          type: 'HIGH_VOLUME_ACCESS',
          message: `Suspicious Activity: ${user.name} viewed ${recentViews.length} highly sensitive records in < 1 minute.`,
          time: new Date().toLocaleTimeString()
        };
        setSecurityAlerts(prev => [alert, ...prev]);
        
        // Add special "Alert" log
        setLogs(prev => [{
          ...newLog,
          isAlert: true,
          details: `⚠️ SECURITY TRIGGER: ${details}`
        }, ...prev.slice(1)]);
      }
    }
  };

  const handleViewRecord = (patient) => {
    handleViewAction(patient);
  };

  const handleViewAction = (patient) => {
    addLog(currentUser, 'VIEW_RECORD', `Accessed file for ${patient.name}`, patient.classification);
  };

  // Filter patients based on search
  const filteredPatients = INITIAL_PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.includes(searchTerm)
  );

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
        <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl w-full max-w-md shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-500/20 p-4 rounded-full">
              <Shield size={48} className="text-blue-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white text-center mb-2">IAM & Audit Monitor</h1>
          <p className="text-slate-400 text-center mb-8 text-sm">Select an identity to access the database</p>
          
          <div className="space-y-4">
            {users.map(user => (
              <button
                key={user.id}
                onClick={() => handleLogin(user)}
                className="w-full flex items-center justify-between p-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-blue-500 rounded-xl transition-all group"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className="bg-slate-600 p-2 rounded-lg group-hover:bg-blue-500/20">
                    <User size={20} className="text-slate-300 group-hover:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.role} • {user.department}</p>
                  </div>
                </div>
                <div className="text-slate-500 group-hover:text-blue-400">
                  <Lock size={16} />
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-700 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Security Level: High</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col border-r border-slate-800">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Shield size={24} className="text-white" />
          </div>
          <span className="font-bold text-white tracking-tight">SentinelDB</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'dashboard' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Database size={18} />
            <span>Database</span>
          </button>
          <button 
            onClick={() => setView('logs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${view === 'logs' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Activity size={18} />
            <span>Audit Trail</span>
            {securityAlerts.length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full animate-pulse">
                {securityAlerts.length}
              </span>
            )}
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
              {currentUser.name[0]}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 truncate">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm"
          >
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-slate-800">
            {view === 'dashboard' ? 'Patient Records' : 'System Audit Logs'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium border border-green-200">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Real-time Monitoring Active
            </div>
          </div>
        </header>

        {/* Dynamic View Area */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
          
          {securityAlerts.length > 0 && (
            <div className="mb-6 space-y-3">
              {securityAlerts.map(alert => (
                <div key={alert.id} className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl shadow-sm flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-full">
                    <ShieldAlert className="text-red-600" size={20} />
                  </div>
                  <div>
                    <h4 className="text-red-800 font-bold text-sm">SECURITY ANOMALY DETECTED</h4>
                    <p className="text-red-700 text-sm">{alert.message}</p>
                    <p className="text-red-500 text-[10px] mt-1 font-mono">{alert.time}</p>
                  </div>
                  <button 
                    onClick={() => setSecurityAlerts(prev => prev.filter(a => a.id !== alert.id))}
                    className="ml-auto text-red-400 hover:text-red-600 text-xs font-bold"
                  >
                    DISMISS
                  </button>
                </div>
              ))}
            </div>
          )}

          {view === 'dashboard' ? (
            <div className="space-y-6">
              {/* Search & Tool Bar */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="relative w-full sm:w-96">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text"
                    placeholder="Search records by ID or Name..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Showing {filteredPatients.length} of {INITIAL_PATIENTS.length} records
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient ID</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sensitivity</th>
                      <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredPatients.map((patient) => (
                      <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4 font-mono text-sm text-slate-500">{patient.id}</td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-800">{patient.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                            patient.classification === 'Highly Sensitive' ? 'bg-red-100 text-red-700' :
                            patient.classification === 'Sensitive' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {patient.classification}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => handleViewRecord(patient)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-xs font-medium transition-all shadow-sm"
                          >
                            <Eye size={14} />
                            View Record
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPatients.length === 0 && (
                  <div className="p-12 text-center">
                    <FileText size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-500 font-medium">No records found matching your search</p>
                  </div>
                )}
              </div>

              {/* Educational Note */}
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-4 items-start">
                <AlertTriangle className="text-blue-500 shrink-0 mt-0.5" size={18} />
                <div className="text-sm text-blue-800">
                  <p className="font-bold mb-1">IAM Project Demo:</p>
                  Click "View Record" multiple times quickly (especially on "Highly Sensitive" rows) to trigger the automated security response in the Audit Trail.
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-1">Total Logs Collected</p>
                  <p className="text-3xl font-bold text-slate-800">{logs.length}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-1">Active User</p>
                  <p className="text-3xl font-bold text-blue-600">{currentUser.name}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-sm font-medium text-slate-500 mb-1">Security Warnings</p>
                  <p className="text-3xl font-bold text-red-600">{logs.filter(l => l.isAlert).length}</p>
                </div>
              </div>

              {/* Log List */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Activity size={16} className="text-blue-400" />
                    Real-time Audit Log
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <Clock size={12} />
                    AUTO-REFRESHING
                  </div>
                </div>
                <div className="divide-y divide-slate-100 max-h-[60vh] overflow-y-auto font-mono text-xs">
                  {logs.map((log) => (
                    <div key={log.id} className={`p-4 flex gap-4 items-start ${log.isAlert ? 'bg-red-50 animate-pulse' : 'hover:bg-slate-50 transition-colors'}`}>
                      <div className="shrink-0 text-slate-400 mt-1">{log.timestamp}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-slate-700">{log.user}</span>
                          <span className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded text-[9px] font-bold uppercase">{log.role}</span>
                          <span className="text-slate-400">•</span>
                          <span className={`font-bold ${
                            log.action === 'VIEW_RECORD' ? 'text-blue-600' : 
                            log.action === 'LOGIN' ? 'text-green-600' : 'text-slate-500'
                          }`}>{log.action}</span>
                        </div>
                        <div className={`text-sm ${log.isAlert ? 'text-red-700 font-bold' : 'text-slate-500'}`}>
                          {log.details}
                        </div>
                      </div>
                      <div className="shrink-0">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                          log.classification === 'Highly Sensitive' ? 'border-red-200 text-red-600 bg-red-50' :
                          log.classification === 'Sensitive' ? 'border-amber-200 text-amber-600 bg-amber-50' :
                          'border-slate-200 text-slate-500 bg-slate-50'
                        }`}>
                          {log.classification}
                        </span>
                      </div>
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <div className="p-12 text-center text-slate-400 italic">
                      Waiting for system activity...
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;