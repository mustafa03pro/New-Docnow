import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import os1 from "./orthoimg/os1.webp";
import os2 from "./orthoimg/os2.webp";
import os3 from "./orthoimg/os3.webp";
import os4 from "./orthoimg/os4.webp";
import os5 from "./orthoimg/os5.webp";
import os6 from "./orthoimg/os6.webp";
import os7 from "./orthoimg/os7.webp";
import os8 from "./orthoimg/os8.webp";
import os9 from "./orthoimg/os9.webp";
import os10 from "./orthoimg/os10.webp";
import os11 from "./orthoimg/os11.webp";
import os12 from "./orthoimg/os12.webp";
import os13 from "./orthoimg/os13.webp";
import os14 from "./orthoimg/os14.webp";
import os15 from "./orthoimg/os15.webp";
import os16 from "./orthoimg/os16.webp";
import os17 from "./orthoimg/os17.webp";
import os18 from "./orthoimg/os18.webp";
import os19 from "./orthoimg/os19.webp";
import os20 from "./orthoimg/os20.webp";
import os21 from "./orthoimg/os21.webp";
import os22 from "./orthoimg/os22.webp";
import os23 from "./orthoimg/os23.webp";
import os24 from "./orthoimg/os24.webp";
import os25 from "./orthoimg/os25.webp";
import os26 from "./orthoimg/os26.webp";
import os27 from "./orthoimg/os27.webp";
import os28 from "./orthoimg/os28.webp";
import os29 from "./orthoimg/os29.webp";
import os30 from "./orthoimg/os30.webp";
import os31 from "./orthoimg/os31.webp";

const orthoSurgeons = [
    { name: "Dr. R. Suneel", experience: "17 years", hospital: "Medicover Hospitals", image:os1 },
    { name: "Dr. Krishna Kiran Eachempati", experience: "24 years", hospital: "Medicover Hospitals", image:os2 },
    { name: "Dr. V Surya Prakash Rao", experience: "29 years", hospital: "Medicover Hospitals", image:os3 },
    { name: "Dr. Natesh Kolusu", experience: "16 years", hospital: "Virinchi Hospitals", image:os4 },
    { name: "Dr. Mir Jawad Zar Khan", experience: "24 years", hospital: "Germanten Hospitals", image:os5 },
    { name: "Dr. Krishna Yerramilli", experience: "57 years", hospital: "Vivekananda Hospital", image:os6 },
    { name: "Dr. Kishore B Reddy", experience: "20 years", hospital: "Amor Hospitals", image:os7 },
    { name: "Dr. Sunil Apisingi", experience: "24 years", hospital: "Medicover Hospitals", image:os8 },
    { name: "Dr. Sandeep Prasad", experience: "30 years", hospital: "Health Valley Hospital", image:os9 },
    { name: "Dr. Uday Reddy", experience: "17 years", hospital: "Pure Hospitals", image: os10 },
    { name: "Dr. P Siddharth Reddy", experience: "16 years", hospital: "Archana Hospitals", image: os11 },
    { name: "Dr. Sridhar Musthyala", experience: "25 years", hospital: "Shri Sigma Hospital", image: os12 },
    { name: "Dr. Mallikarjun Rao", experience: "31 years", hospital: "Medicover Hospitals", image: os13 },
    { name: "Dr. Shyam Sunder Rendedla", experience: "18 years", hospital: "Germanten Hospitals", image: os14 },
    { name: "Dr. Sandeep Manthena", experience: "21 years", hospital: "Nextgen Hospitals", image: os15 },
    { name: "Dr. Abhilash Kumar V S S", experience: "18 years", hospital: "Amor Hospitals", image: os16 },
    { name: "Dr. Prashanth B.R.K", experience: "16 years", hospital: "Sree Manju Hospitals", image: os17 },
    { name: "Dr. S V L Narasimha Reddy", experience: "16 years", hospital: "Medone Hospitals", image: os18 },
    { name: "Dr. Vinay Kishore Ponnala", experience: "17 years", hospital: "Medicover Hospitals", image: os19 },
    { name: "Dr. Prabhat Lakkireddi", experience: "29 years", hospital: "Regenio Orthopaedics", image: os20 },
    { name: "Dr. K Gopinath", experience: "23 years", hospital: "KGH The Family Hospital", image: os21 },
    { name: "Dr. Ajay Kumar Paruchuri", experience: "22 years", hospital: "Ajay Orthopedic Clinic", image: os22 },
    { name: "Dr. Sushanth M. V.", experience: "26 years", hospital: "Kasturi Multispeciality Hospital", image: os23 },
    { name: "Dr. Aravind Gandra", experience: "22 years", hospital: "Cure Super Speciality Ortho & Spine Clinics", image: os24 },
    { name: "Dr. Manjunath Reddy G", experience: "24 years", hospital: "Universal Clinics", image: os25 },
    { name: "Dr. Kiran Reddy Chennuri", experience: "19 years", hospital: "Kindle Clinics", image: os26 },
    { name: "Dr. M. Ranganath Reddy", experience: "22 years", hospital: "Neo Asian Clinics", image: os27 },
    { name: "Dr. Mithun Jakkan", experience: "17 years", hospital: "Ashmita Ortho Spine Care", image: os28 },
    { name: "Dr. Vidyasagar Chandankere", experience: "22 years", hospital: "Rainbow Children's Hospital", image: os29 },
    { name: "Dr. Arun Vontela", experience: "16 years", hospital: "Dr. Arun Vontela Speciality Orthopaedics", image: os30 },
    { name: "Dr. Madhukiran Yarlagadda", experience: "16 years", hospital: "Ortho Xperts Spine & Joint Clinics", image:os31 },
  ];

  const OrthoSurgeonList = () => {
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
          <h1 className="q">Orthopedic Surgeons</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {orthoSurgeons.map((doctor, index) => (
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
  
  export default OrthoSurgeonList;