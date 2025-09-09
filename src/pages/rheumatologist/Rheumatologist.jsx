import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import rh1 from './rheimg/rh1.webp';
import rh2 from './rheimg/rh2.webp';
import rh3 from './rheimg/rh3.webp';
import rh4 from './rheimg/rh4.webp';
import rh5 from './rheimg/rh5.webp';
import rh6 from './rheimg/rh6.webp';
import rh7 from './rheimg/rh7.webp';
import rh8 from './rheimg/rh8.webp';
import rh9 from './rheimg/rh9.webp';
import rh10 from './rheimg/rh10.webp';
import rh11 from './rheimg/rh11.webp';
import rh12 from './rheimg/rh12.webp';
import rh13 from './rheimg/rh13.png';
import rh14 from './rheimg/rh14.png';
import rh15 from './rheimg/rh15.webp';
import rh16 from './rheimg/rh16.webp';
import rh17 from './rheimg/rh17.webp';
import rh18 from './rheimg/rh18.webp';

const rheumatologists = [
  { name: "Dr. Dheeraj Kondagari", experience: "22 years", hospital: "Endorheuma Care", image: rh1 },
  { name: "Dr. Raj Kiran", experience: "20 years", hospital: "Star Hospitals", image: rh2 },
  { name: "Dr. Jugal Kishore Kadel", experience: "29 years", hospital: "Care Hospitals + 6 more", image: rh3 },
  { name: "Dr. Sunitha Kayidhi", experience: "12 years", hospital: "Continental Hospitals", image: rh4 },
  { name: "Dr. Sarvajeet Pal", experience: "35 years", hospital: "Advance Rheumatology Center", image: rh5 },
  { name: "Dr. U R K Rao", experience: "46 years", hospital: "Sri Deepti Rheumatology Center", image: rh6 },
  { name: "Dr. Sagar Bhattad", experience: "16 years", hospital: "Ankura Hospital for Women & Children + 2 more", image: rh7 },
  { name: "Dr. A N Roy", experience: "21 years", hospital: "Arthritis & Osteoporosis Clinic", image: rh8 },
  { name: "Dr. Sarath Chandra Mouli Veeravalli", experience: "37 years", hospital: "KIMS - Krishna Institute of Medical Sciences", image: rh9 },
  { name: "Dr. P L Srinivas", experience: "32 years", hospital: "Srinivasa Hospital", image: rh10 },
  { name: "Dr. Aditya", experience: "15 years", hospital: "Center For Integrative Medicine", image: rh11 },
  { name: "Dr. Aedula Srisaila Datta", experience: "16 years", hospital: "KIMS - Krishna Institute of Medical Sciences", image: rh12 },
  { name: "Dr. Aruna S Malipeddi", experience: "28 years", hospital: "Citizens Speciality Hospitals", image: rh13 },
  { name: "Dr. Vijaya Prasanna.P", experience: "11 years", hospital: "KIMS - Krishna Institute of Medical Sciences", image: rh14 },
  { name: "Dr. Spoorthy Kothapalli", experience: "13 years", hospital: "Spoorthy Rheumatology & Kidney Care", image: rh15 },
  { name: "Dr. Rajeshwer Reddy Guda", experience: "11 years", hospital: "Kamineni Hospitals", image: rh16 },
  { name: "Dr. Mohammad Irfan", experience: "11 years", hospital: "Medicover Cancer Hospital + 1 more", image: rh17 },
  { name: "Dr. Shruti Sripati", experience: "22 years", hospital: "Medi Hub Medical Clinics", image: rh18 }
];

const RheumatologistList = () => {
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
          <h1 className="q">Rheumatologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {rheumatologists.map((doctor, index) => (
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
  
  export default RheumatologistList;
