import React, { useState } from "react";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler"; // Assuming you have AppointmentScheduler component
import './DoctorCards.css';

import neuro1 from "/src/components/NeurologistList/neuroimg/neuro1.webp";
import neuro2 from "/src/components/NeurologistList/neuroimg/neuro2.webp";
import neuro3 from "/src/components/NeurologistList/neuroimg/neuro3.webp";
import neuro4 from "/src/components/NeurologistList/neuroimg/neuro4.webp";
import neuro6 from "/src/components/NeurologistList/neuroimg/neuro6.webp";

const doctors = [
  
  { name: "Dr. Siddartha Reddy", experience: "17 yrs", hospital: "Siddarth Neuro Centre", image: neuro1 },
  { name: "Dr. S Srikanth Reddy", experience: "21 yrs", hospital: "Medicover Hospitals + 1 more", image: neuro2 },
  { name: "Dr. Vikram Reddy", experience: "16 yrs", hospital: "Medicover Hospitals + 1 more", image: neuro3 },
  { name: "Dr. Hari Radhakrishna", experience: "46 yrs", hospital: "Medicover Hospitals", image: neuro4 },
  { name: "Dr. B V Deepa Rani", experience: "16 yrs", hospital: "Sai Deepa Hospital", image: neuro6 },
];

const DoctorCards1 = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowScheduler(true);
  };

  const handleRedirect = () => {
    window.location.href = "/neurologist";
  };

  return (
    <div className="carps" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px" }}>
      <h1 className="q">NEUROLOGIST</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
        {doctors.map((doctor, index) => (
          <div key={index} className="doctor-card" style={{ padding: "16px", width: "250px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", border: "1px solid #ddd", borderRadius: "8px" }}>
            <img src={doctor.image} alt={doctor.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
            <h2 style={{ fontSize: "18px", fontWeight: "600", marginTop: "10px" }}>{doctor.name}</h2>
            <p style={{ fontSize: "14px", color: "#666" }}>Hospital: {doctor.hospital}</p>
            <p style={{ fontSize: "14px", color: "#666" }}>Experience: {doctor.experience}</p>
            <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={() => handleBookAppointment(doctor)}
                style={{ padding: "8px 12px", backgroundColor: "black", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", width:"100%" }}
              >
                Book Appointment
              </button>
              
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={handleRedirect}
        style={{ marginTop: "24px", padding: "10px 20px", backgroundColor: "black", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
      >
        See More Doctors
      </button>

      {showScheduler && selectedDoctor && (
        <div
          className="scheduler-modal"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
            <div
            style={{
              background: "white",
              borderRadius: "12px",
              maxWidth: "800px",
              width: "90%",
              maxHeight: "90%",
              overflowY: "auto",
              position: "relative",
            }}
          >
            <AppointmentScheduler doctor={selectedDoctor} onClose={() => setShowScheduler(false)} isFromDoctorCards={true} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCards1;
