import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
// Image imports
import gp1 from "./generalimg/gp1.webp";
import gp2 from "./generalimg/gp2.webp";
import gp3 from "./generalimg/gp3.webp";
import gp4 from "./generalimg/gp4.webp";
import gp5 from "./generalimg/gp5.webp";
import gp6 from "./generalimg/gp6.webp";
import gp7 from "./generalimg/gp7.webp";
import gp8 from "./generalimg/gp8.webp";
import gp9 from "./generalimg/gp9.webp";
import gp10 from "./generalimg/gp10.webp";
import gp11 from "./generalimg/gp11.webp";
import gp12 from "./generalimg/gp12.webp";
import gp13 from "./generalimg/gp13.png";
import gp14 from "./generalimg/gp14.webp";
import gp15 from "./generalimg/gp15.webp";
import gp16 from "./generalimg/gp16.webp";
import gp17 from "./generalimg/gp17.webp";
import gp18 from "./generalimg/gp18.webp";
import gp19 from "./generalimg/gp19.webp";
import gp20 from "./generalimg/gp20.webp";
import gp21 from "./generalimg/gp21.webp";
import gp22 from "./generalimg/gp22.webp";
import gp23 from "./generalimg/gp23.webp";
import gp24 from "./generalimg/gp24.webp";
import gp25 from "./generalimg/gp25.webp";
import gp26 from "./generalimg/gp26.webp";
import gp27 from "./generalimg/gp27.webp";
import gp28 from "./generalimg/gp28.webp";
import gp29 from "./generalimg/gp29.webp";
import gp30 from "./generalimg/gp30.webp";
import gp31 from "./generalimg/gp31.webp";
import gp32 from "./generalimg/gp32.webp";
import gp33 from "./generalimg/gp33.webp";
import gp34 from "./generalimg/gp34.webp";
import gp35 from "./generalimg/gp35.webp";
import gp36 from "./generalimg/gp36.webp";
import gp37 from "./generalimg/gp37.webp";

const generalPhysicians = [
    { name: "Dr. Chetan", experience: "13 - 14 years", hospital: "Dr. Chetan's Homeo Clinics", image: gp1 },
    { name: "Dr. Mithil B Ghushe", experience: "22 years", hospital: "Medicover Hospitals", image: gp2 },
    { name: "Dr. Lakshmikanth Reddy", experience: "19 years", hospital: "Medicover Hospitals", image: gp3 },
    { name: "Dr. Rajesh Vukkala", experience: "28 years", hospital: "Nextgen Hospitals + 3 more", image: gp4 },
    { name: "Dr. K Vamsi Mohan", experience: "15 years", hospital: "Pragma Hospitals", image: gp5 },
    { name: "Dr. Naveen Kumar Pothireddy", experience: "16 years", hospital: "Medicover Hospitals + 1 more", image: gp6 },
    { name: "Dr. Y Geeta Devi", experience: "27 years", hospital: "Health Valley Hospital", image: gp7 },
    { name: "Dr. Ajit Kumar Azad", experience: "19 years", hospital: "Sree Manju Hospitals", image: gp8 },
    { name: "Dr. Malin Begum Shaik", experience: "18 years", hospital: "Little Stars and She Hospital + 1 more", image: gp9 },
    { name: "Dr. Vijay Immaneni", experience: "23 years", hospital: "Amor Hospitals + 2 more", image: gp10 },
    { name: "Dr. Agarwal Reeta Jagdish", experience: "23 years", hospital: "Laalityam Hospitals + 1 more", image: gp11 },
    { name: "Dr. K Arvinda Sagar", experience: "15 years", hospital: "Sreshta Multi Speciality Hospital", image: gp12 },
    { name: "Dr. P. Chandra Shekar", experience: "16 years", hospital: "Prathima Hospitals + 2 more", image: gp13 },
    { name: "Dr. Mohammed Anfas", experience: "19 years", hospital: "Mythri Hospital + 1 more", image: gp14 },
    { name: "Dr. Subhash Chander", experience: "53 years", hospital: "New Life Speciality Homeo Care", image: gp15 },
    { name: "Dr. S. Mahalakshmi", experience: "42 years", hospital: "Doctor's Polyclinic & Diagnostic Center", image: gp16 },
    { name: "Dr. Sonal Jain", experience: "15 years", hospital: "Dr Sonals Health Care Centre", image: gp17 },
    { name: "Dr. Neelwanti Soni", experience: "22 years", hospital: "Apollo Medical Centre", image: gp18 },
    { name: "Dr. Kolkunda Vijay Kumar", experience: "19 years", hospital: "Medione Family Clinics + 1 more", image: gp19 },
    { name: "Dr. Gowri Sankar Bapanapalli", experience: "27 years", hospital: "Nox Speciality Clinic", image: gp20 },
    { name: "Dr. Srinivas Jakkinaboina", experience: "27 years", hospital: "MedSurge Clinics + 1 more", image: gp21 },
    { name: "Dr. Shehzad Ruman", experience: "12 years", hospital: "Sugar.Fit Diabetes Centres + 2 more", image: gp22 },
    { name: "Dr. Suvarna Kumari Narava", experience: "11 years", hospital: "Go Hospital", image: gp23 },
    { name: "Dr. S. Ravindra Kumar", experience: "33 years", hospital: "Aster Prime Hospital", image: gp24 },
    { name: "Dr. Naveen Reddy A", experience: "21 years", hospital: "Aster Prime Hospital + 1 more", image: gp25 },
    { name: "Dr. Harish Kadarala", experience: "21 years", hospital: "Vijaya Nursing Home", image: gp26 },
    { name: "Dr. K S N Ravi Teja", experience: "9 years", hospital: "Medicover Hospitals", image: gp27 },
    { name: "Dr. Lalitha Devi Nori", experience: "45 years", hospital: "Apollo Clinic", image: gp28 },
    { name: "Dr. P. Gautam", experience: "30 years", hospital: "MetroCare Clinics + 1 more", image: gp29 },
    { name: "Dr. Manoj Kumar Dash", experience: "28 years", hospital: "Apollo Clinic + 1 more", image: gp30 },
    { name: "Dr. Ranga Srikanth", experience: "19 years", hospital: "Mythri Hospital", image: gp31 },
    { name: "Dr. Mubashir Ahmed", experience: "16 years", hospital: "Mythri Hospital", image: gp32 },
    { name: "Dr. Rahul Chirag", experience: "14 years", hospital: "Medics Healthcare", image: gp33 },
    { name: "Dr. K Sandeep Reddy", experience: "17 years", hospital: "Pro Health Multispecialty Clinic + 1 more", image: gp34 },
    { name: "Dr. K Sai Pooja Pranathi", experience: "8 years", hospital: "Hope Children's Hospital", image: gp35 },
    { name: "Dr. Erukulla Adarsh", experience: "7 years", hospital: "Hope Children's Hospital + 1 more", image: gp36 },
    { name: "Dr. Samar Sen Popuri", experience: "16 years", hospital: "Peoples Polyclinic + 1 more", image: gp37 }
  ];
  
  

const GeneralPhysicianList = () => {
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
        <h1 className="q">General Physicians</h1>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
          {generalPhysicians.map((doctor, index) => (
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

export default GeneralPhysicianList;
