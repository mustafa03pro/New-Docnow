import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import hm1 from './hemaimg/hm1.webp';
import hm2 from './hemaimg/hm2.webp';
import hm3 from './hemaimg/hm3.webp';
import hm4 from './hemaimg/hm4.webp';
import hm5 from './hemaimg/hm5.webp';
import hm6 from './hemaimg/hm6.webp';
import hm7 from './hemaimg/hm7.webp';
import hm8 from './hemaimg/hm8.png';

const hematologists = [
  { name: 'Dr. S.K. Gupta', experience: '19 years', hospital: 'Hematology & BMT Institute International, Kukatpally', image: hm1 },
  { name: 'Dr. Padmaja Lokireddy', experience: '27 years', hospital: 'Avasa Hospital, Manikonda', image: hm2 },
  { name: 'Dr. S.K. Gupta', experience: '20 years', hospital: 'Continental Hospitals, Gachibowli', image: hm3 },
  { name: 'Dr. Anil Aribandi', experience: '30 years', hospital: 'American Oncology Institute, Lingampally', image: hm4 },
  { name: 'Dr. Ganesh Jaishetwar', experience: '22 years', hospital: 'Yashoda Hospital, Somajiguda', image: hm5 },
  { name: 'Dr. Srinivas Bacchu', experience: '28 years', hospital: 'Parameshwari Diagnostic Centre, Dilsukhnagar', image: hm6 },
  { name: 'Dr. Vikram Kumar Gente', experience: '8 years', hospital: 'First Health Diagnostics - Attapur', image: hm7 },
  { name: 'Dr. Basudev Pokhrel', experience: '12 years', hospital: 'American Oncology Institute, Lingampally', image: hm8 },
];

const HematologistList = () => {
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
          <h1 className="q">Hematologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {hematologists.map((doctor, index) => (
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
  
  export default HematologistList;