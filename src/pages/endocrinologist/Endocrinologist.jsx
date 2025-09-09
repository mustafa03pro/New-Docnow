import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"

import ed1 from './endoimg/ed1.webp';
import ed2 from './endoimg/ed2.webp';
import ed3 from './endoimg/ed3.webp';
import ed4 from './endoimg/ed4.webp';
import ed5 from './endoimg/ed5.webp';
import ed6 from './endoimg/ed6.webp';
import ed7 from './endoimg/ed7.webp';
import ed8 from './endoimg/ed8.webp';
import ed9 from './endoimg/ed9.webp';
import ed10 from './endoimg/ed10.png';

const endocrinologists = [
    { name: "Dr. Ravi Kumar", experience: "21 years", hospital: "Advanced Endocrine & Diabetes Hospital & Research Center, KPHB", image: ed1 },
    { name: "Dr. Shyam Kalavalapalli", experience: "31 years", hospital: "Idea Clinics + 2 more, KPHB", image: ed2 },
    { name: "Dr. Jai Simha Reddy", experience: "29 years", hospital: "Idea Clinics + 1 more, KPHB", image: ed3 },
    { name: "Dr. G. Kalyan Chakravarthy", experience: "21 years", hospital: "Idea Clinics + 1 more, KPHB", image: ed4 },
    { name: "Dr. G Arun", experience: "16 years", hospital: "Idea Clinics + 1 more, KPHB", image: ed5 },
    { name: "Dr. Nitin Tamminedi", experience: "11 years", hospital: "Sri Sai Super Speciality Diabetes & Endocrine Centre + 1 more, Pragathi Nagar", image: ed6 },
    { name: "Dr. Shalini Patlolla", experience: "16 years", hospital: "Dr. Shalini's Diabetes, Thyroid & Endocrine Super Specialty Centre, KPHB", image: ed7 },
    { name: "Dr. Griddaluru Veera Chanukya", experience: "22 years", hospital: "Dr Chanukya's Endocrinology & Diabetes Centre, KPHB", image: ed8 },
    { name: "Dr. P Srinivasa Rao", experience: "31 years", hospital: "Idea Clinics, AS Rao Nagar", image: ed9 },
    { name: "Dr. Buddharaju P Varma", experience: "13 years", hospital: "Dr. Padmanabha Varma's Hormone India, Medchal", image: ed10 }
  ];

  const EndocrinologistList = () => {
    const [showScheduler, setShowScheduler] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
  
    const openScheduler = (doctor) => {
      setSelectedDoctor(doctor);
      setShowScheduler(true);
    };
  
    const closeScheduler = () => {
      setSelectedDoctor(null);
      setShowScheduler(false);
    };
  
    return (
      <>
      <Navbar/>
        <div className="carps" style={{
          position: "relative",
          top: "20px",
          paddingTop: "400px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "24px",
          minHeight: "100vh"
        }}>
          <h1 className="q">Endocrinologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {endocrinologists.map((doctor, index) => (
              <div key={index} style={{
                padding: "16px",
                width: "250px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                border: "1px solid #ddd",
                borderRadius: "8px"
              }}>
                <img src={doctor.image} alt={doctor.name} style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px"
                }} />
                <h2 style={{ fontSize: "18px", fontWeight: "600", marginTop: "10px" }}>{doctor.name}</h2>
                <p style={{ fontSize: "14px", color: "#666" }}>Hospital: {doctor.hospital}</p>
                <p style={{ fontSize: "14px", color: "#666" }}>Experience: {doctor.experience}</p>
                <div style={{ marginTop: "16px", textAlign: "center" }}>
                  <button
                    onClick={() => openScheduler(doctor)}
                    style={{
                      padding: "8px 12px",
                      backgroundColor: "black",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}>
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
  
        {showScheduler && (
          <div style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999
          }}>
            <div style={{
              backgroundColor: "#000",
              color: "#fff",
              padding: "30px",
              borderRadius: "16px",
              width: "90%",
              maxWidth: "500px",
              position: "relative"
            }}>
              <button
                onClick={closeScheduler}
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  backgroundColor: "transparent",
                  color: "#fff",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer"
                }}>
                ×
              </button>
              <h2 style={{ marginBottom: "1rem" }}>Book Appointment with {selectedDoctor.name}</h2>
              <AppointmentScheduler doctor={selectedDoctor} onClose={closeScheduler} />
            </div>
          </div>
        )}
  
        <Footer />
      </>
    );
  };
  
  export default EndocrinologistList;
  