import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"

import os1 from './oncoimg/os1.webp';
import os2 from './oncoimg/os2.webp';
import os3 from './oncoimg/os3.webp';
import os4 from './oncoimg/os4.webp';
import os5 from './oncoimg/os5.webp';
import os6 from './oncoimg/os6.webp';
import os7 from './oncoimg/os7.webp';
import os8 from './oncoimg/os8.webp';
import os9 from './oncoimg/os9.webp';
import os10 from './oncoimg/os10.webp';
import os11 from './oncoimg/os11.webp';
import os12 from './oncoimg/os12.webp';
import os13 from './oncoimg/os13.webp';
import os14 from './oncoimg/os14.webp';


const oncologists = [
    { name: "Dr. Ravi Chander Veligeti", experience: "23 years", hospital: "Medicover Cancer Hospital, Hitech City", image: os1 },
    { name: "Dr. Venkateswara Kumar", experience: "16 years", hospital: "Amor Hospitals, Kukatpally", image: os2 },
    { name: "Dr. M S S Keerthi", experience: "15 years", hospital: "Medone Hospitals, Kompally", image: os3 },
    { name: "Dr. Katta Charu Goutham", experience: "12 years", hospital: "Amor Hospitals, Kukatpally", image: os4 },
    { name: "Dr. Mohana Vamsy CH", experience: "34 years", hospital: "Omega Hospitals, Gachibowli", image: os5 },
    { name: "Dr. Mohammed Mujtaba Ali", experience: "15 years", hospital: "Mythri Hospital, Gudimalkapur", image: os6 },
    { name: "Dr. Kishore Chandra Korada", experience: "6 years", hospital: "My Doctor Multi-Speciality Hospital, Hafeezpet", image: os7 },
    { name: "Dr. Addala Pavan Kumar", experience: "18 years", hospital: "Hegde Hospital, Madhapur", image: os8 },
    { name: "Dr. Mohd Ghouse Mohiuddin", experience: "17 years", hospital: "G M Hospital, Mehdipatnam", image: os9 },
    { name: "Dr. Pavan Kumar J", experience: "15 years", hospital: "Medicover Cancer Hospital, Hitech City", image: os10 },
    { name: "Dr. S.K.Gupta", experience: "19 years", hospital: "Hematology & BMT Institute International, Kukatpally", image: os11 },
    { name: "Dr. Sujana Priya", experience: "12 years", hospital: "Apollo Medical Centre, Kondapur", image: os12 },
    { name: "Dr. K.Girish Kumar", experience: "21 years", hospital: "Sunseed Hospitals, Ecil", image: os13 },
    { name: "Dr. Levaka Rahul Reddy", experience: "12 years", hospital: "Apollo Clinic, Manikonda", image: os14 }
  ];
  
  const OncologistList = () => {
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
          <h1 className="q">Oncologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {oncologists.map((doctor, index) => (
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
  
  export default OncologistList;