import React, { useState } from "react";
import "./DoctorCards.css";

import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";

import doctor1 from "/src/pages/Cardiologist/cardimg/promod.webp";
import doctor2 from "/src/pages/Cardiologist/cardimg/sri.webp";
import doctor3 from "./images/63ca3112-04c4-42f2-ad47-7b49b016175b.webp";
import doctor4 from "/src/pages/Cardiologist/cardimg/balaji.webp";
import doctor5 from "/src/pages/Cardiologist/cardimg/krishna.webp";

const doctors = [
  { name: "Dr. Pramod Kumar Dhar", hospital: "Virinchi Hospitals", experience: "25 years", image: doctor1 },
  { name: "Dr. P Sridhar", hospital: "Medicover Hospitals", experience: "24 years", image: doctor2 },
  { name: "Dr. Anil Krishna Gundala", hospital: "Medicover Hospitals", experience: "22 years", image: doctor3 },
  { name: "Dr. R. Balaji", hospital: "Medicover Hospitals", experience: "36 years", image: doctor4 },
  { name: "Dr. Krishna Prasad A R", hospital: "Medicover Hospitals", experience: "31 years", image: doctor5 },
];

const DoctorCards = () => {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const handleRedirect = () => {
    window.location.href = "/cardiologist";
  };

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowScheduler(true);
  };

  return (
    <div className="carps" style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px" }}>
      <h1 className="q">CARDIOLOGIST</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
        {doctors.map((doctor, index) => (
          <div
            key={index}
            style={{
              padding: "16px",
              width: "250px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "white",
            }}
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h2 style={{ fontSize: "18px", fontWeight: "600", marginTop: "10px" }}>{doctor.name}</h2>
            <p style={{ fontSize: "14px", color: "#666" }}>Hospital: {doctor.hospital}</p>
            <p style={{ fontSize: "14px", color: "#666" }}>Experience: {doctor.experience}</p>
            <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between" }}>
              <button
                style={{
                  padding: "8px 12px",
                  backgroundColor: "black",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  width: "100%",
                }}
                onClick={() => handleBookAppointment(doctor)}
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        style={{
          marginTop: "24px",
          padding: "10px 20px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={handleRedirect}
      >
        See More Doctors
      </button>

      {/* Appointment Scheduler Modal */}
      {showScheduler && selectedDoctor && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "100%",
            width: "100%",
            background: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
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
            <AppointmentScheduler doctor={selectedDoctor} onClose={() => setShowScheduler(false) } isFromDoctorCards={true} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCards;
