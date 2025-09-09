import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import np1 from './nepimg/np1.webp';
import np2 from './nepimg/np2.webp';
import np3 from './nepimg/np3.webp';
import np4 from './nepimg/np4.webp';
import np5 from './nepimg/np5.webp';
import np6 from './nepimg/np6.webp';
import np7 from './nepimg/np7.webp';
import np8 from './nepimg/np8.webp';
import np9 from './nepimg/np9.webp';
import np10 from './nepimg/np10.webp';
import np11 from './nepimg/np11.webp';
import np12 from './nepimg/np12.webp';
import np13 from './nepimg/np13.webp';
import np14 from './nepimg/np14.webp';
import np15 from './nepimg/np15.png';
import np16 from './nepimg/np16.webp';

const nephrologists = [
    { name: "Dr. KS Nayak", experience: "40 years", hospital: "Virinchi Hospitals + 1 more", image: np1 },
    { name: "Dr. Kamal Kiran", experience: "31 years", hospital: "Medicover Hospitals", image: np2 },
    { name: "Dr. Ratan Jha", experience: "36 years", hospital: "Hope Children's Hospital", image: np3 },
    { name: "Dr. Shabhana Nazneen", experience: "18 years", hospital: "Germanten Hospitals + 1 more", image: np4 },
    { name: "Dr. B. Sudhakar", experience: "49 years", hospital: "Aster Prime Hospital", image: np5 },
    { name: "Dr. B Vikram Kumar", experience: "18 years", hospital: "Aster Prime Hospital", image: np6 },
    { name: "Dr. Kiran Kumar Mukku", experience: "21 years", hospital: "Dr. Kiran's Renal Center + 2 more", image: np7 },
    { name: "Dr. Praveen Kumar Etta", experience: "19 years", hospital: "Khairatabad Clinic + 1 more", image: np8 },
    { name: "Dr. Arun Kumar Donakonda", experience: "13 years", hospital: "Medicover Hospitals", image: np9 },
    { name: "Dr. Aswini Kumar Panigrahi", experience: "20 years", hospital: "Apollo Clinic + 4 more", image: np10 },
    { name: "Dr. Naveen Kumar Medi", experience: "13 years", hospital: "Virinchi Hospitals", image: np11 },
    { name: "Dr. Srinayan Katari", experience: "14 years", hospital: "Jade Clinics + 2 more", image: np12 },
    { name: "Dr. Kiran MK", experience: "29 years", hospital: "Alpha Hospital", image: np13 },
    { name: "Dr. Aswini Dutt T", experience: "12 years", hospital: "Renova Neelima Hospitals + 2 more", image: np14 },
    { name: "Dr. D Arun Kumar", experience: "14 years", hospital: "Medicover Hospitals + 1 more", image: np15 },
    { name: "Dr. Santosh Hedau", experience: "19 years", hospital: "Idea Clinics + 1 more", image: np16 }
  ];
  
  const NephrologistList = () => {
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
          <h1 className="q">Nephrologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {nephrologists.map((doctor, index) => (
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
  
  export default NephrologistList;