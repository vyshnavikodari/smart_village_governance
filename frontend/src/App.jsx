import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ResidentForm from './components/ResidentForm';
import TaxDashboard from './components/TaxDashboard';
import GrievanceForm from './components/GrievanceForm'; 
import AdminComplaints from './components/AdminComplaints';
import WelfareChecker from './components/WelfareChecker';
import Login from './components/Login'; 
import AddNotice from './components/AddNotice';
import Infrastructure from "./components/Infrastructure";
import VillageAnalytics from './components/VillageAnalytics';
import VillageFunds from './components/VillageFunds';

// NOTE: If you don't have these files yet, keep them commented out!
// import ResidentHome from './components/ResidentHome'; 

function App() {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    window.location.href = '/login';
  };

  

  return (
    <Router>
      <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', background: '#f4f7f6' }}>
        <nav style={{ padding: '15px', background: '#2c3e50', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/" style={linkStyle}>🏠 Registration</Link>
            <Link to="/report-issue" style={linkStyle}>📢 Complaints</Link>
            
            {isAdmin && (
              <>
                <Link to="/admin" style={linkStyle}>📊 Tax Portal</Link>
                <Link to="/admin-complaints" style={linkStyle}>🛠️ Admin</Link>
                <Link to="/welfare" style={linkStyle}>🔍 Welfare</Link>
                <Link to="/infrastructure" style={linkStyle}>🌐 Live Status</Link>
                <Link to="/manage-notices" style={linkStyle}>📢 Notices</Link>
                <Link to="/analytics" style={linkStyle}>📊 Analytics</Link>
                <Link to="/transparency" style={linkStyle}>💰 Fund Transparency</Link>
              </>
            )}
          </div>
          
          <div>
            {isAdmin ? (
              <button onClick={handleLogout} style={logoutBtn}>Logout</button>
            ) : (
              <Link to="/login" style={linkStyle}>Admin Login</Link>
            )}
          </div>
        </nav>

        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<ResidentForm />} />
            <Route path="/report-issue" element={<GrievanceForm />} />
            <Route path="/login" element={<Login />} />
            
            {/* Admin Protected Routes */}
            <Route path="/admin" element={isAdmin ? <TaxDashboard /> : <Login />} />
            <Route path="/admin-complaints" element={isAdmin ? <AdminComplaints /> : <Login />} />
            <Route path="/welfare" element={isAdmin ? <WelfareChecker /> : <Login />} />
            <Route path="/manage-notices" element={isAdmin ? <AddNotice /> : <Login />} />
            <Route path="/analytics" element={isAdmin ? <VillageAnalytics /> : <Login />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/transparency" element={<VillageFunds />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const linkStyle = { color: 'white', textDecoration: 'none', fontSize: '14px' };
const logoutBtn = { background: '#e74c3c', color: 'white', border: 'none', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' };

export default App;