import React, { useState } from "react";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler"; // Assuming you have AppointmentScheduler component
import './DoctorCards.css';

import gp1 from "/src/pages/General physician/generalimg/gp1.webp";
import gp2 from "/src/pages/General physician/generalimg/gp2.webp";
import gp3 from "/src/pages/General physician/generalimg/gp3.webp";
import gp4 from "/src/pages/General physician/generalimg/gp4.webp";
import gp5 from "/src/pages/General physician/generalimg/gp5.webp";

const doctors = [
  { name: "Dr. Chetan", experience: "13 - 14 years", hospital: "Dr. Chetan's Homeo Clinics", image: gp1 },
  { name: "Dr. Mithil B Ghushe", experience: "22 years", hospital: "Medicover Hospitals", image: gp2 },
  { name: "Dr. Lakshmikanth Reddy", experience: "19 years", hospital: "Medicover Hospitals", image: gp3 },
  { name: "Dr. Rajesh Vukkala", experience: "28 years", hospital: "Nextgen Hospitals + 3 more", image: gp4 },
  { name: "Dr. K Vamsi Mohan", experience: "15 years", hospital: "Pragma Hospitals", image: gp5 },
];

const DoctorCards2 = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowScheduler(true);
  };

  const handleRedirect = () => {
    window.location.href = "/generalphysician";
  };

  return (
    <div className="carps" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px" }}>
      <h1 className="q">GENERAL PHYSICIAN</h1>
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
                style={{ padding: "8px 12px", backgroundColor: "black", color: "white", border: "none", width:"100%", borderRadius: "4px", cursor: "pointer" }}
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

export default DoctorCards2;
