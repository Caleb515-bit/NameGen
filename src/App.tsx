import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // 1. Initialize state as null
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  // 2. Define the fetch function
  const fetchProfile = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://randomuser.me/api/')
      const data = await response.json()
      setProfile(data.results[0])
    } catch (error) {
      console.error("Error fetching user profile:", error)
    } finally {
      setLoading(false)
    }
  }

  // 3. Run fetch on initial load
  useEffect(() => {
    fetchProfile()
  }, [])
  if (!profile) {
    return (
      <div className="mainCon" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <p style={{ color: '#2e7d32', fontWeight: '600' }}>Loading Profile...</p>
      </div>
    )
  }

  const { name, email, location, login, dob, picture } = profile

  return (
    <div className='mainCon'>
      <div 
        className='personImage' 
        style={{ 
          backgroundImage: `url(${picture.large})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
      </div>
      
      <div className='informationContainer'>
        <div>
          <p><span>Name</span>{`${name.title} ${name.first} ${name.last}`}</p>
        </div>
        <div>
          <p><span>Email</span>{email}</p>
        </div>
        <div>
          <p>
            <span>Location</span>
            {`${location.street.number}, ${location.street.name}, ${location.city}, ${location.state}`}
          </p>
        </div>
        <div>
          <p><span>Username</span>{login.username}</p>
        </div>
        <div>
          <p><span>Password</span>{`${login.password}${login.salt}`}</p>
        </div>
        <div>
          <p><span>Date</span>{dob.date.substring(0, 10)}</p>
        </div>
      </div>
      
      <div>
        <button onClick={fetchProfile} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Profile'}
        </button>
      </div>
    </div>
  )
}

export default App