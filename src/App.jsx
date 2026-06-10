import {useState} from 'react';
import SearchBar from './components/SearchBar';
import fetchGitHubUser from './services/api';
import UserCard from './components/UserCard.jsx';
export default function App() {
  const [username, setUsername] = useState('');
  const[loading,setLoading] = useState(false);
  const[error,setError] = useState('');
  const [user, setUser] = useState(null);
  async function handleSearch() {
    try {
      setLoading(true);

      const data = await fetchGitHubUser(username);

      setUser(data);

      setUsername(""); // Clear input after successful search
    } catch (err) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="App">
      <h1>Github User Search</h1>
      <SearchBar username={username} setUsername={setUsername} handleSearch={handleSearch} />
      
      
      {loading && <p>Loading...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      <UserCard user={user} />
    </div>
  )
}