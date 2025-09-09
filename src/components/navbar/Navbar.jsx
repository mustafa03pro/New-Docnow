import React, { useState } from 'react';
import { SignedIn, SignedOut, UserButton, useClerk } from '@clerk/clerk-react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import Logo from './Gemini_Generated_Image_at6idhat6idhat6i.png';
import Search from './search-interface-symbol.png';

const specialists = [
  "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic Surgeon", "Pediatrician",
  "Psychiatrist", "Radiologist", "General Physician", "Endocrinologist", "Gastroenterologist",
  "Oncologist", "Otolaryngologist (ENT Specialist)", "Nephrologist", "Rheumatologist", "Urologist",
  "Hematologist",
];

const Navbar = () => {
  const [input, setInput] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { redirectToSignIn } = useClerk();

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (value.trim() === "") {
      setFilteredSuggestions([]);
    } else {
      const filtered = specialists.filter((specialist) =>
        specialist.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(filtered);
    }
  };

  const handleLogin = () => {
    redirectToSignIn({ redirectUrl: location.pathname });
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && filteredSuggestions.length > 0) {
      navigate(`/${filteredSuggestions[0].toLowerCase().replace(/\s+/g, '')}`);
    }
  };

  const handleSuggestionClick = (specialist) => {
    setInput(specialist);
    navigate(`/${specialist.toLowerCase().replace(/\s+/g, '')}`);
  };

  return (
    <div className="containerBox">
      <img className='docNow' src={Logo} height='80px' width='80px' alt="Logo" />
      <ul className='First'>
        <li className='first'><a href="/">Home</a></li>
        <li className='first'><a href="/appointment">Appointments</a></li>
        <li className='first'><a href="/Doctors">Doctors</a></li>
        <li className='first'><a href="/firstaid">Save a life</a></li>
        <li className='first'><a href="/details">Med history</a></li>
      </ul>

      <div className='search-container'>
        <input
          type="text"
          placeholder="Search Specialist"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleSearchSubmit}
          className="searchbox"
        />
        <p>{JSON.stringify(filteredSuggestions)}</p> 
        <img src={Search} style={{ mixBlendMode: "darken" }} className="icon" alt="Search Icon" />

  {input.trim() !== "" && (
  <div className={`suggestions-dropdown ${filteredSuggestions.length > 0 ? 'active' : ''}`}>
    <ul className='Sugg'>
      {filteredSuggestions.length > 0 ? (
        filteredSuggestions.map((specialist, index) => (
          <li
            className='suggestionBox'
            key={index}
            onClick={() => handleSuggestionClick(specialist)}
          >
            {specialist}
          </li>
        ))
      ) : (
        <li className='suggestionBox'>No specialist found</li>
      )}
    </ul>
  </div>
)}

      </div>

      <div className="auth-container">
        <SignedOut>
          <button className="black-button logIN" onClick={handleLogin}>Log In</button>
        </SignedOut>

        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </div>
  );
}

export default Navbar;
