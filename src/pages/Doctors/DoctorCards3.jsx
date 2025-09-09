import React, { useState } from "react";
import './DoctorCards.css'
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";

import pd1 from "/src/pages/Pediatrician/pediaimg/pd1.webp";
import pd2 from "/src/pages/Pediatrician/pediaimg/pd2.webp";
import pd3 from "/src/pages/Pediatrician/pediaimg/pd3.webp";
import pd4 from "/src/pages/Pediatrician/pediaimg/pd4.webp";
import pd5 from "/src/pages/Pediatrician/pediaimg/pd5.webp";

const doctors = [
  { name: "Dr. P Madan Mohan Rao", experience: "47 years", hospital: "Hope Children's Hospital", image: pd1 },
    { name: "Dr. Amarnath Kulkarni", experience: "16 years", hospital: "Hope Children's Hospital + 2 more", image: pd2 },
    { name: "Dr. Rajesh Reddy", experience: "17 years", hospital: "Little Stars and She Hospital", image: pd3 },
    { name: "Dr. Yeshwanth Kumar K", experience: "15 years", hospital: "Hope Children's Hospital", image:pd4 },
    { name: "Dr. B Ashwin Kumar", experience: "15 years", hospital: "Sree Manju Hospitals + 1 more", image:pd5 },
];

const DoctorCards3 = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowScheduler(true);
  };

  const handleRedirect = () => {
    window.location.href = "/pediatrician";
  };

  return (
    <div className="carps" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px" }}>
      <h1 className="q">PEDIATRICIAN</h1>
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

export default DoctorCards3;
