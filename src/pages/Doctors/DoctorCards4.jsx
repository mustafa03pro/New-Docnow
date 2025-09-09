import React, { useState } from "react";
import './DoctorCards.css';
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";


import dr1 from "/src/pages/Dermatologist/dermaimg/dr1.webp";
import dr2 from "/src/pages/Dermatologist/dermaimg/dr2.webp";
import dr3 from "/src/pages/Dermatologist/dermaimg/dr3.webp";
import dr4 from "/src/pages/Dermatologist/dermaimg/dr4.webp";
import dr5 from "/src/pages/Dermatologist/dermaimg/dr5.webp";

const doctors = [
  { name: "Dr. Soumya Podduturi", experience: "15 years", hospital: "Dr. Soumya's Aria Skin & Hair Clinic + 1 more", image: dr1 },
  { name: "Dr. Sruthi Alla", experience: "14 years", hospital: "NYRA SKIN & HAIR CLINIC + 2 more", image: dr2 },
  { name: "Dr. Venu Kumari", experience: "20 years", hospital: "Dr. Venus Institute of Skin & Hair + 2 more", image: dr3 },
  { name: "Dr. T N Rekha Singh", experience: "21 years", hospital: "Oliva Skin & Hair Clinic + 1 more", image: dr4 },
  { name: "Dr. Saguna Puttoo", experience: "27 years", hospital: "Dr. Saguna's Premier Dermatology Clinic + 1 more", image: dr5 },
];

const DoctorCards4 = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleRedirect = () => {
    window.location.href = "/dermatologist";
  };

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowScheduler(true);
  };

  return (
    <div className="carps" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px" }}>
      <h1 className="q">DERMATOLOGIST</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
        {doctors.map((doctor, index) => (
          <div key={index} style={{ padding: "16px", width: "250px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", border: "1px solid #ddd", borderRadius: "8px" }}>
            <img src={doctor.image} alt={doctor.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
            <h2 style={{ fontSize: "18px", fontWeight: "600", marginTop: "10px" }}>{doctor.name}</h2>
            <p style={{ fontSize: "14px", color: "#666" }}>Hospital: {doctor.hospital}</p>
            <p style={{ fontSize: "14px", color: "#666" }}>Experience: {doctor.experience}</p>
            <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between" }}>
              <button 
                style={{ padding: "8px 12px", backgroundColor: "black", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%" }}
                onClick={() => handleBookAppointment(doctor)}
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        style={{ marginTop: "24px", padding: "10px 20px", backgroundColor: "black", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        onClick={handleRedirect}
      >
        See More Doctors
      </button>

      {/* Appointment Scheduler Modal */}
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
            <AppointmentScheduler
              doctor={selectedDoctor}
              onClose={() => setShowScheduler(false)}
              isFromDoctorCards={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCards4;
