import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"

import dr1 from "./dermaimg/dr1.webp";
import dr2 from "./dermaimg/dr2.webp";
import dr3 from "./dermaimg/dr3.webp";
import dr4 from "./dermaimg/dr4.webp";
import dr5 from "./dermaimg/dr5.webp";
import dr6 from "./dermaimg/dr6.webp";
import dr7 from "./dermaimg/dr7.webp";
import dr8 from "./dermaimg/dr8.webp";
import dr9 from "./dermaimg/dr9.webp";
import dr10 from "./dermaimg/dr10.webp";
import dr11 from "./dermaimg/dr11.webp";
import dr12 from "./dermaimg/dr12.webp";
import dr13 from "./dermaimg/dr13.webp";
import dr14 from "./dermaimg/dr14.webp";
import dr15 from "./dermaimg/dr15.webp";
import dr16 from "./dermaimg/dr16.webp";
import dr17 from "./dermaimg/dr17.webp";
import dr18 from "./dermaimg/dr18.webp";
import dr19 from "./dermaimg/dr19.webp";
import dr20 from "./dermaimg/dr20.webp";
import dr21 from "./dermaimg/dr21.webp";
import dr22 from "./dermaimg/dr22.webp";
import dr23 from "./dermaimg/dr23.webp";
import dr24 from "./dermaimg/dr24.webp";
import dr25 from "./dermaimg/dr25.webp";
import dr26 from "./dermaimg/dr26.webp";
import dr27 from "./dermaimg/dr27.webp";
import dr28 from "./dermaimg/dr28.webp";
import dr29 from "./dermaimg/dr29.webp";
import dr30 from "./dermaimg/dr30.webp";
import dr31 from "./dermaimg/dr31.webp";
import dr32 from "./dermaimg/dr32.webp";
import dr33 from "./dermaimg/dr33.webp";

const dermatologists = [
    { name: "Dr. Soumya Podduturi", experience: "15 years", hospital: "Dr. Soumya's Aria Skin & Hair Clinic + 1 more", image: dr1 },
    { name: "Dr. Sruthi Alla", experience: "14 years", hospital: "NYRA SKIN & HAIR CLINIC + 2 more", image: dr2 },
    { name: "Dr. Venu Kumari", experience: "20 years", hospital: "Dr. Venus Institute of Skin & Hair + 2 more", image: dr3 },
    { name: "Dr. T N Rekha Singh", experience: "21 years", hospital: "Oliva Skin & Hair Clinic + 1 more", image: dr4 },
    { name: "Dr. Saguna Puttoo", experience: "27 years", hospital: "Dr. Saguna's Premier Dermatology Clinic + 1 more", image: dr5 },
    { name: "Dr. V. Shirisha", experience: "19 years", hospital: "Shirisha Skin & Hair Clinic + 1 more", image: dr6 },
    { name: "Dr. Bhargavi Adusumilli", experience: "22 years", hospital: "Be Skin Hair Clinic", image: dr7 },
    { name: "Dr. Shalini Patodiya", experience: "18 years", hospital: "Amber Skin & Hair Clinics + 2 more", image: dr8 },
    { name: "Dr. Nagaraju D", experience: "13 years", hospital: "Shweta Dental Skin and Hair Transplant Centre", image: dr9 },
    { name: "Dr. P N Reddy", experience: "15 years", hospital: "Regrow Clinic + 1 more", image: dr10 },
    { name: "Dr. Sruthi Gondi", experience: "15 years", hospital: "Science Of Skin + 1 more", image: dr11 },
    { name: "Dr. G L Sitara", experience: "15 years", hospital: "Dr Sitara Advanced Skin And Hair Clinic + 2 more", image: dr12 },
    { name: "Dr. B Anand", experience: "19 years", hospital: "Smile N Glow Dental & Skin Hospital + 1 more", image: dr13 },
    { name: "Dr. Neena Kondapally", experience: "17 years", hospital: "Avah Skin Hair Aesthetics", image: dr14 },
    { name: "Dr. Y Nikhil Kumar Reddy", experience: "14 years", hospital: "Ira Clinic + 1 more", image: dr15 },
    { name: "Dr. Sajjan R Agarwal", experience: "47 years", hospital: "Rama Skin Clinic + 1 more", image: dr16 },
    { name: "Dr. Shravya G", experience: "19 years", hospital: "Anceita Skin and Hair Clinic", image: dr17 },
    { name: "Dr. Deepthi Atmakuri", experience: "11 years", hospital: "Clinica Derm and Clinica Pain", image: dr18 },
    { name: "Dr. Harika Ramisetty", experience: "16 years", hospital: "TruSkin Dermatology Lasers and Anti-Aging Clinic", image: dr19 },
    { name: "Dr. Ishani Chakravarty", experience: "22 years", hospital: "Aviva Skin, Laser & Hair Clinic", image: dr20 },
    { name: "Dr. Madhavi Pudi", experience: "18 years", hospital: "Dr. Madhavi’s Advanced Skin Hair and Laser Clinic", image: dr21 },
    { name: "Dr. Sirisha Yanegalla", experience: "15 years", hospital: "Derma 360 + 1 more", image: dr22 },
    { name: "Dr. Archana S A", experience: "11 years", hospital: "Tricare Skin Hair Aesthetics", image: dr23 },
    { name: "Dr. Rajeshwari", experience: "22 years", hospital: "Dr. Rajeshwari's Skin Care And Hair Restoration Centre + 4 more", image: dr24 },
    { name: "Dr. Syeda Nikhat", experience: "28 years", hospital: "Skin Care", image: dr25 },
    { name: "Dr. Nishant Jain", experience: "9 years", hospital: "Dr. Nishant's Skin Hair Clinic", image: dr26 },
    { name: "Dr. Tripathy Sanjita", experience: "19 years", hospital: "Oliva Skin & Hair Clinic", image: dr27 },
    { name: "Dr. Mallikarjun", experience: "12 years", hospital: "DIVI Speciality Clinics", image: dr28 },
    { name: "Dr. Meghana Komsani", experience: "21 years", hospital: "Oliva Skin & Hair Clinic", image: dr29 },
    { name: "Dr. Swetha Ravi", experience: "15 years", hospital: "Aakrithi Skin And Hair Clinic + 1 more", image: dr30 },
    { name: "Dr. Satyanarayana Murthy Komakula", experience: "36 years", hospital: "Apollo Clinic", image: dr31 },
    { name: "Dr. P Suprith Reddy", experience: "13 years", hospital: "Pelle Skin and Hair Clinic", image: dr32 },
    { name: "Dr. Keerthi Subramaniam", experience: "16 years", hospital: "Oliva Skin and Hair Clinic", image: dr33 },
  ];

  const DermatologistList = () => {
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
          <h1 className="q">Dermatologist</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {dermatologists.map((doctor, index) => (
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
  
  export default DermatologistList;