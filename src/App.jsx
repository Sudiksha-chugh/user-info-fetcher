import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [repos, setRepos] = useState([]);

  // Load theme from localStorage or default to 'light'
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Apply theme class to <body>
  useEffect(() => {
    document.body.classList.remove('light', 'dark'); // Remove any existing theme classes
    document.body.classList.add(theme);              // Add the current theme class
  }, [theme]);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme); // Save to localStorage
  };

  // Fetch GitHub user data
  const fetchUser = async () => {
    if (!username) {
      setError("Please enter a Github username.");
      return;
    }

    setLoading(true);
    setError('');
    setUserData(null);
    setRepos([]);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error('User not found');
      }
      const data = await response.json();
      const reposResponse = await fetch(data.repos_url);
      const reposData = await reposResponse.json();
      const topRepos = reposData.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5);
      setRepos(topRepos);
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>GitHub User Info Fetcher</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={fetchUser}>Fetch User</button>

      <button onClick={toggleTheme}>
        Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      {loading && <p>Loading user info...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {userData && (
        <div className="user-card">
          <img
            src={userData.avatar_url}
            alt="Avatar"
            style={{ width: '100px', borderRadius: '50%' }}
          />
          <h2>{userData.name || 'No name'}</h2>
          <p><strong>Username:</strong> {userData.login}</p>
          <p><strong>Bio:</strong> {userData.bio || 'N/A'}</p>
          <p><strong>Followers:</strong> {userData.followers}</p>
          <p><strong>Following:</strong> {userData.following}</p>
          <p><strong>Public Repos:</strong> {userData.public_repos}</p>
        </div>
      )}

      {repos.length > 0 && (
        <div>
          <h3>Top Repositories:</h3>
          <ul>
            {repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  {repo.name} ⭐ {repo.stargazers_count}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
