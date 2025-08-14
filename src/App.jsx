import React, { useState } from 'react';
import './App.css';
import { FaTwitter, FaInstagram, FaFacebook } from 'react-icons/fa';
import { FaSearch } from "react-icons/fa";


function App() {
  const [league, setLeague] = useState('');
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');

  const fetchTeams = async () => {
    if (!league) {
      setError('Please enter a league name.');
      return;
    }

    const apiUrl = `https://www.thesportsdb.com/api/v1/json/123/search_all_teams.php?l=${encodeURIComponent(league)}`;

    try {
      const res = await fetch(apiUrl);
      const data = await res.json();

      if (data.teams) {
        setTeams(data.teams);
        setError('');
      } else {
        setTeams([]);
        setError('No teams found.');
      }
    } catch (err) {
      console.error(err);
      setError('Error fetching data.');
    }
  };

  
  return (
    <div className="App">
      <h1>🏆 Football Teams Explorer</h1>
      <div className="search-bar">
        <input
          type="text"
          value={league}
          placeholder="Enter League Name"
          onChange={(e) => setLeague(e.target.value)}
          onKeyDown={(e) => {
      if (e.key === 'Enter') {
        fetchTeams();
      }
    }}
        />
        <button onClick={fetchTeams} className="search-btn">
  <FaSearch />
</button>

      </div>
      {error && <p className="error">{error}</p>}

      <div className="teams-container">
        {teams.map((team) => (
          <div className="team-card" key={team.idTeam}>
            <div className="social-links">
  {team.strTwitter && (
    <a href={`https://${team.strTwitter}`} target="_blank" rel="noopener noreferrer">
      <FaTwitter className="social-icon" />
    </a>
  )}
  {team.strInstagram && (
    <a href={`https://${team.strInstagram}`} target="_blank" rel="noopener noreferrer">
      <FaInstagram className="social-icon" />
    </a>
  )}
  {team.strFacebook && (
    <a href={`https://${team.strFacebook}`} target="_blank" rel="noopener noreferrer">
      <FaFacebook className="social-icon" />
    </a>
  )}
</div>

            <div className='formedyear'>
              <h2>{team.intFormedYear}</h2>
            </div>
            <h3>{team.strTeam}</h3>
            <p className={`description ${team.showFull ? 'expanded' : ''}`}>
  {team.strDescriptionEN || "No description available."}
</p>
{team.strDescriptionEN && (
  <button
    className="toggle-btn"
    onClick={() =>
      setTeams(teams.map(t =>
        t.idTeam === team.idTeam ? { ...t, showFull: !t.showFull } : t
      ))
    }
  >
    {team.showFull ? "Show Less" : "Read More"}
  </button>
)}


            <div className='league'>
              <p>{team.strLeague}</p>
              </div>
              <div className='bottom'>
            <div className='bottomstad'>
              <p>🏟 {team.strStadium}</p>
              </div>
            <div className='bottomcount'>
              <p>📍 {team.strCountry}</p>
              </div>
              </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
