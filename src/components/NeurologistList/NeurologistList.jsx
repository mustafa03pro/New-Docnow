import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar"


import neuro1 from "./neuroimg/neuro1.webp";
import neuro2 from "./neuroimg/neuro2.webp";
import neuro3 from "./neuroimg/neuro3.webp";
import neuro4 from "./neuroimg/neuro4.webp";
import neuro6 from "./neuroimg/neuro6.webp";
import neuro7 from "./neuroimg/neuro7.webp";
import neuro8 from "./neuroimg/neuro8.webp";
import neuro9 from "./neuroimg/neuro9.webp";
import neuro10 from "./neuroimg/neuro10.webp";
import neuro11 from "./neuroimg/neuro11.webp";
import neuro12 from "./neuroimg/neuro12.webp";
import neuro13 from "./neuroimg/neuro13.webp";
import neuro14 from "./neuroimg/neuro14.webp";
import neuro15 from "./neuroimg/neuro15.webp";
import neuro16 from "./neuroimg/neuro16.webp";
import neuro17 from "./neuroimg/neuro17.webp";
import neuro18 from "./neuroimg/neuro18.webp";
import neuro19 from "./neuroimg/neuro19.webp";
import neuro20 from "./neuroimg/neuro20.webp";
import neuro21 from "./neuroimg/neuro21.webp";
import neuro22 from "./neuroimg/neuro22.webp";
import neuro23 from "./neuroimg/neuro23.webp";
import neuro24 from "./neuroimg/neuro24.webp";
import neuro25 from "./neuroimg/neuro25.webp";
import neuro26 from "./neuroimg/neuro26.webp";
import neuro27 from "./neuroimg/neuro27.webp";
import neuro28 from "./neuroimg/neuro28.webp";
import neuro29 from "./neuroimg/neuro29.webp";
import neuro30 from "./neuroimg/neuro30.webp";
import AppointmentScheduler from "../AppointmentScheduler/AppointmentScheduler";

const neurologists = [
  { name: "Dr. Siddartha Reddy", experience: "17 yrs", hospital: "Siddarth Neuro Centre", image: neuro1 },
  { name: "Dr. S Srikanth Reddy", experience: "21 yrs", hospital: "Medicover Hospitals + 1 more", image: neuro2 },
  { name: "Dr. Vikram Reddy", experience: "16 yrs", hospital: "Medicover Hospitals + 1 more", image: neuro3 },
  { name: "Dr. Hari Radhakrishna", experience: "46 yrs", hospital: "Medicover Hospitals", image: neuro4 },
  { name: "Dr. B V Deepa Rani", experience: "16 yrs", hospital: "Sai Deepa Hospital", image: neuro6 },
  { name: "Dr. Sanjeev Kumar", experience: "23 yrs", hospital: "Medicover Hospitals + 3 more", image: neuro7 },
  { name: "Dr. P. Chandra Shekar", experience: "16 yrs", hospital: "Prathima Hospitals + 2 more", image: neuro8 },
  { name: "Dr. Neehar Potluri", experience: "25 yrs", hospital: "Neehar Neuro Centre", image: neuro9 },
  { name: "Dr. Kamera Sateesh Kumar", experience: "24 yrs", hospital: "Anitha Neuro Clinic + 1 more", image: neuro10 },
  { name: "Dr. Srikanth Boini", experience: "12 yrs", hospital: "Srikanth Neuro Centre", image: neuro11 },
  { name: "Dr. Ranjith G", experience: "14 yrs", hospital: "Medicover Hospitals", image: neuro12 },
  { name: "Dr. Sri Ram Chandra Damaraju", experience: "34 yrs", hospital: "Lakshmi Hospital", image: neuro13 },
  { name: "Dr. Anirudh Rao Deshmukh", experience: "7 yrs", hospital: "Aster Prime Hospital", image: neuro14 },
  { name: "Dr. Abhishek M", experience: "14 yrs", hospital: "Medicover Hospitals", image: neuro15 },
  { name: "Dr. Mukheem Mudabbir", experience: "10 yrs", hospital: "Mythri Hospital + 1 more", image: neuro16 },
  { name: "Dr. Niloufer Ali", experience: "14 yrs", hospital: "Aster Prime Hospital", image: neuro17 },
  { name: "Dr. Sandhya Alapati", experience: "14 yrs", hospital: "Virinchi Hospitals", image: neuro18 },
  { name: "Dr. Niveditha Sai Chandra", experience: "15 yrs", hospital: "Shenoy Hospitals + 2 more", image: neuro19 },
  { name: "Dr. Suma K.", experience: "20 yrs", hospital: "Suma Neuro Care + 1 more", image: neuro20 },
  { name: "Dr. Shailesh Mohan Badole", experience: "20 yrs", hospital: "Neuro Care Clinic", image: neuro21 },
  { name: "Dr. Sasidhar Pamulapati", experience: "12 yrs", hospital: "Dr. Sasi Neuro Care", image: neuro22 },
  { name: "Dr. Dheemanth Eareddy", experience: "10 yrs", hospital: "Neumed Clinics", image: neuro23 },
  { name: "Dr. M Jayasree", experience: "20 yrs", hospital: "Vibha Ortho Neuro Care Clinic", image: neuro24 },
  { name: "Dr. M Sai Sravanthi", experience: "14 yrs", hospital: "Medicover Hospitals", image: neuro25 },
  { name: "Dr. Alluri Neeraja", experience: "20 yrs", hospital: "Goutam Neuro Care", image: neuro26 },
  { name: "Dr. Yeshwanth Paidimarri", experience: "16 yrs", hospital: "Neo Asian Clinics + 1 more", image: neuro27 },
  { name: "Dr. Nikhila Batchu", experience: "5 yrs", hospital: "Sunseed Hospitals", image: neuro28 },
  { name: "Dr. Santosh Sriram", experience: "8 yrs", hospital: "Apollo Clinic", image: neuro29 },
  { name: "Dr. Murali Krishna Konda", experience: "8 yrs", hospital: "Pranadhara Super Speciality Hospital", image: neuro30 }
];

const NeurologistList = () => {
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
        position:"relative",
        top:"20px",
        paddingTop: "400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px",
        minHeight: "100vh"
      }}>
        <h1 className="q">Neurologist</h1>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
          {neurologists.map((doctor, index) => (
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
            <AppointmentScheduler doctor={selectedDoctor} onClose={closeScheduler}  />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default NeurologistList;
