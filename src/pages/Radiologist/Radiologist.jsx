import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import rd1 from './radioimg/rd1.webp';
import rd2 from './radioimg/rd2.webp';
import rd3 from './radioimg/rd3.webp';
import rd4 from './radioimg/rd4.webp';
import rd5 from './radioimg/rd5.webp';
import rd6 from './radioimg/rd6.webp';
import rd7 from './radioimg/rd7.webp';
import rd8 from './radioimg/rd8.webp';
import rd9 from './radioimg/rd9.webp';
import rd10 from './radioimg/rd10.webp';
import rd11 from './radioimg/rd11.webp';
import rd12 from './radioimg/rd12.webp';
import rd13 from './radioimg/rd13.webp';

const radiologists = [
    { name: "Dr. Praveen Puralasetti", experience: "15 years experience", hospital: "Sree Manju Hospitals, Hyderabad", image: rd1 },
    { name: "Dr. Shaileshkumar Garge", experience: "17 years experience", hospital: "Amor Hospitals, Hyderabad", image: rd2 },
    { name: "Dr. Satish Kumar P", experience: "19 years experience", hospital: "Apollo Clinic, Nizampet", image: rd3 },
    { name: "Dr. Hemalatha Gummireddy", experience: "12 years experience", hospital: "Apollo Clinic, Chanda Nagar", image: rd4 },
    { name: "Dr. Vijay Kumar", experience: "15 years experience", hospital: "Apollo Spectra Hospitals, Kothaguda", image: rd5 },
    { name: "Dr. Rajah V Koppala", experience: "30 years experience", hospital: "Avis Hospitals, Jubilee Hills", image: rd6 },
    { name: "Dr. Sudhir Pudi", experience: "25 years experience", hospital: "Dr Sudhir's Scan Center, Balkampet", image: rd7 },
    { name: "Dr. Abhilash Sandhyala", experience: "15 years experience", hospital: "Flow Vascular Clinic, Kukatpally", image: rd8 },
    { name: "Dr. P. Roopa", experience: "24 years experience", hospital: "Preeti Urology and Kidney Hospital, Kukatpally", image: rd9 },
    { name: "Dr. Prasad Nallana", experience: "11 years experience", hospital: "Icon Hospitals, Kukatpally", image: rd10 },
    { name: "Dr. Revanth V", experience: "16 years experience", hospital: "Prasad Hospital, Pragathi Nagar", image: rd11 },
    { name: "Dr. Siva Prasad Chavva", experience: "20 years experience", hospital: "KIMS Hospital, Kondapur", image: rd12 },
    { name: "Dr. Abhilash P", experience: "12 years experience", hospital: "UDBHAVA HOSPITALS, Miyapur", image: rd13 }
  ];

  const RadiologistList = () => {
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
          <h1 className="q">Radiologists</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {radiologists.map((doctor, index) => (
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
  
  export default RadiologistList;