import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"

import gs1 from './gasimg/gs1.webp';
import gs2 from './gasimg/gs2.webp';
import gs3 from './gasimg/gs3.webp';
import gs4 from './gasimg/gs4.webp';
import gs5 from './gasimg/gs5.webp';
import gs6 from './gasimg/gs6.webp';
import gs7 from './gasimg/gs7.webp';
import gs8 from './gasimg/gs8.webp';
import gs9 from './gasimg/gs9.webp';
import gs10 from './gasimg/gs10.webp';
import gs11 from './gasimg/gs11.webp';
import gs12 from './gasimg/gs12.webp';
import gs13 from './gasimg/gs13.webp';
import gs14 from './gasimg/gs14.webp';
import gs15 from './gasimg/gs15.webp';
import gs16 from './gasimg/gs16.webp';
import gs17 from './gasimg/gs17.webp';
import gs18 from './gasimg/gs18.webp';
import gs19 from './gasimg/gs19.webp';
import gs20 from './gasimg/gs20.webp';
import gs21 from './gasimg/gs21.webp';
import gs22 from './gasimg/gs22.webp';

const gastroenterologists = [
    { name: "Dr. Arun Arora", experience: "15 years", hospital: "Medicover Hospitals", image: gs1 },
    { name: "Dr. Kishore Reddy", experience: "20 years", hospital: "Medicover Hospitals, +1 more", image: gs2 },
    { name: "Dr. Subrahmaneswara Babu", experience: "17 years", hospital: "Medone Hospitals, +2 more", image: gs3 },
    { name: "Dr. B.V.N. Kumar Sureddi", experience: "23 years", hospital: "Virinchi Hospitals, +1 more", image: gs4 },
    { name: "Dr. Viswanath Kamisetty", experience: "9 years", hospital: "Gokul Gastro & Liver Care", image: gs5 },
    { name: "Dr. Suraj Uppalapati", experience: "13 years", hospital: "Gastro 360, +2 more", image: gs6 },
    { name: "Dr. Surya Prakash Sabbu", experience: "12 years", hospital: "Gastro 360, +1 more", image: gs7 },
    { name: "Dr. Narendra Gogireddy", experience: "11 years", hospital: "Asthra Speciality Clinic, +1 more", image: gs8 },
    { name: "Dr. Sreekanth Appasani", experience: "21 years", hospital: "Shine Gastro Clinic", image: gs9 },
    { name: "Dr. Parijat Ram Tripathi", experience: "15 years", hospital: "Ankura Hospital for Women & Children, +1 more", image: gs10 },
    { name: "Dr. Bharat Kumar Nara", experience: "23 years", hospital: "Insight Diagnostics, +1 more", image: gs11 },
    { name: "Dr. Chandra Sekhar Puli", experience: "23 years", hospital: "London Gastro Care", image: gs12 },
    { name: "Dr. Nagarjuna Yarlagadda", experience: "33 years", hospital: "Endo Viz Hospital", image: gs13 },
    { name: "Dr. N Karunakar Reddy", experience: "21 years", hospital: "Nextgen Hospitals, +1 more", image: gs14 },
    { name: "Dr. Srinivasulu Dudyala", experience: "14 years", hospital: "Srinivas Gastro and Liver clinic", image: gs15 },
    { name: "Dr. Vanarasiyugandar Bhargav", experience: "10 years", hospital: "My Health Hospital, +1 more", image: gs16 },
    { name: "Dr. B Varun", experience: "12 years", hospital: "Cygnus Institute Of Gastroenterology", image: gs17 },
    { name: "Dr. K. Bala Murali Krishna", experience: "22 years", hospital: "KIMS Hospital, +1 more", image: gs18 },
    { name: "Dr. Vijaykumar C. Bada", experience: "20 years", hospital: "KIMS Hospital", image: gs19 },
    { name: "Dr. Surendar Reddy Baradhi", experience: "24 years", hospital: "Padmavathi Gastro And Liver Hospital, +1 more", image: gs20 },
    { name: "Dr. V Pavan Kumar", experience: "18 years", hospital: "KIMS Hospital", image: gs21 },
    { name: "Dr. Prasad Neelam", experience: "15 years", hospital: "Sravani Hospital", image: gs22 }
  ];
  
  const GastroenterologistList = () => {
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
          <h1 className="q">Gastroenterologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {gastroenterologists.map((doctor, index) => (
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
  
  export default GastroenterologistList;
  