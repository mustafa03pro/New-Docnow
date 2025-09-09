import React from "react";

const specialties = [
  "Orthopedic Surgeon", "Psychiatrist", "Radiologist", "Endocrinologist", "Gastroenterologist", 
  "Oncologist", "Otolaryngologist (ENT Specialist)", "Nephrologist", "Rheumatologist", "Urologist", "Hematologist"
];

const SpecialtyButtons = () => {
  const handleSpecialtyClick = (specialty) => {
    window.location.href = `/${specialty.toLowerCase().replace(/\s+/g, "")}`;
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", padding: "20px" }}>
      {specialties.map((specialty, index) => (
        <button 
          key={index} 
          onClick={() => handleSpecialtyClick(specialty)} 
          style={{ 
            padding: "10px 15px", 
            backgroundColor: "black", 
            color: "white", 
            border: "2px solid white", 
            borderRadius: "5px", 
            cursor: "pointer" 
          }}
        >
          {specialty}
        </button>
      ))}
    </div>
  );
};

export default SpecialtyButtons;
