import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import AddCarForm from '../components/Admin/AddCarForm'
import AdminCarCard from '../components/Admin/AdminCarCard'
import './AdminPage.css'

const AdminPage = () => {
  // Initialize from localStorage logic is replaced by onAuthStateChanged, 
  // but we can start with false effectively.
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [fetchError, setFetchError] = useState('')
  const [showAddCar, setShowAddCar] = useState(false)

  // Cars Data State
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        fetchCars();
      } else {
        setIsLoggedIn(false);
        setCars([]);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchCars = async () => {
    setLoading(true);
    setFetchError('');
    console.log('Fetching cars...');
    try {
      // Don't fetch if no user
      if (!auth.currentUser) return;

      const response = await fetch('http://localhost:5000/api/cars', {
        headers: {
          'Cache-Control': 'no-cache'
          // Note: Public GET doesn't strictly need auth for viewing, but if we want to secure it later we can.
          // For now, keep GET public or optional auth. 
        }
      });
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      const result = await response.json();
      console.log('Fetch result:', result);
      if (result.success && Array.isArray(result.data.cars)) {
        console.log('Setting cars:', result.data.cars);
        setCars(result.data.cars);
      } else {
        console.error('Unexpected cars data format:', result);
        setCars([]);
        setFetchError('Received invalid data format from server');
      }
    } catch (err) {
      console.error('Error fetching cars:', err);
      setFetchError(`Failed to load cars: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, loginData.email, loginData.password)
      // onAuthStateChanged will handle state update
      setError('')
    } catch (err) {
      console.error('Login error:', err)
      setError('Invalid email or password')
    }
  }

  // State for editing
  const [editingCar, setEditingCar] = useState(null);

  // ... (fetchCars, handleLogin, etc.)

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setLoginData({ email: '', password: '' })
      setShowAddCar(false)
      setEditingCar(null)
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  const handleDeleteCar = async (carId) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;

    try {
      if (!auth.currentUser) return;
      const token = await auth.currentUser.getIdToken();
      const response = await fetch(`http://localhost:5000/api/cars/${carId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (result.success) {
        setCars(prev => prev.filter(c => c.id !== carId));
      } else {
        alert('Failed to delete car: ' + result.error);
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Error deleting car');
    }
  };

  // ... (handleDeleteCar)

  const handleEditCar = (car) => {
    setEditingCar(car);
    setShowAddCar(true);
  };

  // Check if logged in
  if (!isLoggedIn) {
    return (
      <div className="admin-page">
        <div className="admin-dashboard" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
          <div className="login-card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '400px' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#111827' }}>Admin Login</h1>
            {error && <div className="error-message" style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
            <form onSubmit={handleLogin}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#374151', fontWeight: '500' }}>Email</label>
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  required
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '6px' }}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#374151', fontWeight: '500' }}>Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '6px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // If showing Add/Edit Car Form
  if (showAddCar) {
    return (
      <div className="admin-page">
        <div className="admin-dashboard">
          <div className="admin-header">
            <h1>{editingCar ? 'Edit Car' : 'Add New Car'}</h1>
            <button onClick={() => { setShowAddCar(false); setEditingCar(null); }} className="btn btn-secondary">
              Back to Dashboard
            </button>
          </div>
          <AddCarForm
            initialData={editingCar}
            onCancel={() => { setShowAddCar(false); setEditingCar(null); }}
            onSuccess={() => {
              setShowAddCar(false);
              setEditingCar(null);
              fetchCars(); // Refresh list on success
            }}
            auth={auth}
          />
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="admin-page">
      <div className="admin-dashboard">
        {/* Admin Header */}
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <div className="header-actions">
            {/* <button className="btn btn-outline" style={{marginRight: '1rem'}}>Download PDF</button> */}
            <button onClick={handleLogout} className="btn btn-secondary logout-btn">
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon cars">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">{cars.length}</span>
              <span className="stat-label">Total Cars</span>
            </div>
          </div>
          {/* Other stats remain static for now */}
          <div className="stat-card">
            <div className="stat-icon inquiries">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">156</span>
              <span className="stat-label">Inquiries</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon sold">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">5000+</span>
              <span className="stat-label">Cars Sold</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon views">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-number">12.5K</span>
              <span className="stat-label">Page Views</span>
            </div>
          </div>
        </div>

        {/* Add Car Button & Listings */}
        <div className="admin-section">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Car Listings</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn btn-secondary" onClick={fetchCars} disabled={loading} title="Refresh List">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10"></polyline>
                  <polyline points="1 20 1 14 7 14"></polyline>
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                </svg>
              </button>
              <button className="btn btn-primary" onClick={() => setShowAddCar(true)}>
                + Add New Car
              </button>
            </div>
          </div>

          {fetchError && (
            <div className="error-message" style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
              {fetchError}
              <button onClick={fetchCars} style={{ marginLeft: '10px', textDecoration: 'underline', background: 'none', border: 'none', color: '#b91c1c', cursor: 'pointer' }}>Try Again</button>
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading cars...</div>
          ) : cars.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '12px' }}>
              <p>No cars found. Add your first car listing!</p>
            </div>
          ) : (
            <div className="admin-cars-grid">
              {cars.map(car => (
                <AdminCarCard
                  key={car.id}
                  car={car}
                  onEdit={handleEditCar}
                  onDelete={handleDeleteCar}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminPage
