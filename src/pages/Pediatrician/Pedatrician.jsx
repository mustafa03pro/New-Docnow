import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import pd1 from "./pediaimg/pd1.webp";
import pd2 from "./pediaimg/pd2.webp";
import pd3 from "./pediaimg/pd3.webp";
import pd4 from "./pediaimg/pd4.webp";
import pd5 from "./pediaimg/pd5.webp";
import pd6 from "./pediaimg/pd6.webp";
import pd7 from "./pediaimg/pd7.webp";
import pd8 from "./pediaimg/pd8.webp";
import pd9 from "./pediaimg/pd9.webp";
import pd10 from "./pediaimg/pd10.webp";
import pd11 from "./pediaimg/pd11.webp";
import pd12 from "./pediaimg/pd12.webp";
import pd13 from "./pediaimg/pd13.webp";
import pd14 from "./pediaimg/pd14.webp";
import pd15 from "./pediaimg/pd15.webp";
import pd16 from "./pediaimg/pd16.webp";
import pd17 from "./pediaimg/pd17.webp";
import pd18 from "./pediaimg/pd18.webp";
import pd19 from "./pediaimg/pd19.webp";
import pd20 from "./pediaimg/pd20.webp";
import pd21 from "./pediaimg/pd21.png";
import pd22 from "./pediaimg/pd22.webp";
import pd23 from "./pediaimg/pd23.webp";
import pd24 from "./pediaimg/pd24.webp";
import pd25 from "./pediaimg/pd25.webp";
import pd26 from "./pediaimg/pd26.webp";
import pd27 from "./pediaimg/pd27.webp";
import pd28 from "./pediaimg/pd28.webp";
import pd29 from "./pediaimg/pd29.webp";
import pd30 from "./pediaimg/pd30.webp";
import pd31 from "./pediaimg/pd31.webp";
import pd32 from "./pediaimg/pd32.webp";
import pd33 from "./pediaimg/pd33.webp";
import pd34 from "./pediaimg/pd34.webp";
import pd35 from "./pediaimg/pd35.webp";
import pd36 from "./pediaimg/pd36.webp";
import pd37 from "./pediaimg/pd37.webp";
import pd38 from "./pediaimg/pd38.webp";
import pd39 from "./pediaimg/pd39.webp";
import pd40 from "./pediaimg/pd40.webp";
import pd41 from "./pediaimg/pd41.webp";
import pd42 from "./pediaimg/pd42.webp";
import pd43 from "./pediaimg/pd43.webp";
import pd44 from "./pediaimg/pd44.webp";
import pd45 from "./pediaimg/pd45.webp";
import pd46 from "./pediaimg/pd46.webp";
import pd47 from "./pediaimg/pd47.webp";

const pediatricians = [
    { name: "Dr. P Madan Mohan Rao", experience: "47 years", hospital: "Hope Children's Hospital", image: pd1 },
    { name: "Dr. Amarnath Kulkarni", experience: "16 years", hospital: "Hope Children's Hospital + 2 more", image: pd2 },
    { name: "Dr. Rajesh Reddy", experience: "17 years", hospital: "Little Stars and She Hospital", image: pd3 },
    { name: "Dr. Yeshwanth Kumar K", experience: "15 years", hospital: "Hope Children's Hospital", image:pd4 },
    { name: "Dr. B Ashwin Kumar", experience: "15 years", hospital: "Sree Manju Hospitals + 1 more", image:pd5 },
    { name: "Dr. Satish Ghanta", experience: "27 years", hospital: "Little Stars and She Hospital + 1 more", image:pd6 },
    { name: "Dr. Shashi Dhar Thakur", experience: "15 years", hospital: "Green Med Hospital", image:pd7 },
    { name: "Dr. M. Chandra Sekhar", experience: "31 years", hospital: "Amor Hospitals + 1 more", image:pd8 },
    { name: "Dr. Malin Begum Shaik", experience: "18 years", hospital: "Little Stars and She Hospital + 1 more", image:pd9 },
    { name: "Dr. Srikanth Darisetty", experience: "15 years", hospital: "Dr. D. Srikanth Clinic", image: pd10 },
    { name: "Dr. Ashwin Reddy", experience: "19 years", hospital: "Ashwin Children Hospital + 1 more", image: pd11 },
    { name: "Dr. Ganta Rami Reddy", experience: "13 years", hospital: "Neo Asian Clinics + 1 more", image: pd12 },
    { name: "Dr. Kamalakar", experience: "20 years", hospital: "Lotus Hospitals, Kukatpally", image: pd13 },
    { name: "Dr. Divya Nalamalapu", experience: "8 years", hospital: "Asthra Speciality Clinic", image: pd14 },
    { name: "Dr. P.K. Rajeev", experience: "20 years", hospital: "Shreyass Clinic + 1 more", image: pd15 },
    { name: "Dr. Prasanna Lakshmi Mettupalli", experience: "12 years", hospital: "Gnanvi's Child Care Paediatric Clinic", image: pd16 },
    { name: "Dr. Bhargavi Arun", experience: "18 years", hospital: "Ragavi Hospital + 1 more", image: pd17 },
    { name: "Dr. B Naresh Goud", experience: "12 years", hospital: "Aadi Children's Clinic", image: pd18 },
    { name: "Dr. Avani", experience: "14 years", hospital: "Cradle Child Clinic + 1 more", image: pd19 },
    { name: "Dr. Sharmila K", experience: "29 years", hospital: "Apollo Cradle & Children’s Hospital + 1 more", image: pd20 },
    { name: "Dr. Amer Khan", experience: "11 years", hospital: "Hope Children's Hospital", image: pd21 },
    { name: "Dr. Kiranmaye", experience: "11 years", hospital: "My Doctor Multi-Speciality Hospital", image: pd22 },
    { name: "Dr. Satish Reddy Hashampalli", experience: "12 years", hospital: "Cloudnine Hospital (formerly The Birthplace)", image: pd23 },
    { name: "Dr. G. Prathyusha", experience: "11 years", hospital: "DIVI Speciality Clinics + 1 more", image: pd24 },
    { name: "Dr. N Sridevi", experience: "13 years", hospital: "Little Stars and She Hospital", image: pd25 },
    { name: "Dr. Suryaprakash Hedda", experience: "14 years", hospital: "Renova Neelima Hospitals", image: pd26 },
    { name: "Dr. Taheer Shaik", experience: "19 years", hospital: "Apollo Cradle & Children’s Hospital + 2 more", image: pd27 },
    { name: "Dr. Mukesh Kumar Khetan", experience: "24 years", hospital: "Rainbow Children's Hospital + 1 more", image: pd28 },
    { name: "Dr. Uday Kumar Sahu", experience: "32 years", hospital: "Savitri Children's Clinic", image: pd29 },
    { name: "Dr. Narender Tatikonda", experience: "28 years", hospital: "Aster Prime Hospital", image: pd30 },
    { name: "Dr. Sravanthi J", experience: "23 years", hospital: "Sai Vani Superspeciality Hospital", image: pd31 },
    { name: "Dr. C. Suresh Kumar", experience: "43 years", hospital: "Apollo Cradle & Children’s Hospital + 1 more", image: pd32 },
    { name: "Dr. Faisal B Nahdi", experience: "24 years", hospital: "Rainbow Children's Hospital", image: pd33 },
    { name: "Dr. P. Kirthini", experience: "23 years", hospital: "Tripura Children's Clinic", image: pd34 },
    { name: "Dr. S Sridevi", experience: "49 years", hospital: "Apex Medical and Dental Centre + 1 more", image: pd35 },
    { name: "Dr. D. Srikanth Reddy", experience: "24 years", hospital: "Children's Clinic & Vaccination Centre", image: pd36 },
    { name: "Dr. Arif Ahmed", experience: "36 years", hospital: "Apollo Cradle & Children’s Hospital + 1 more", image: pd37 },
    { name: "Dr. Ramesh Konanki", experience: "22 years", hospital: "Rainbow Children's Hospital + 1 more", image: pd38 },
    { name: "Dr. Pratima Verma", experience: "22 years", hospital: "Rainbow Children's Hospital + 1 more", image: pd39 },
    { name: "Dr. Dinesh Kumar Chirla", experience: "34 years", hospital: "Rainbow Children's Clinic", image: pd40 },
    { name: "Dr. Navitha", experience: "15 years", hospital: "Medicover Woman & Child Hospitals", image: pd41 },
    { name: "Dr. Neelima K V A R", experience: "25 years", hospital: "Rainbow Children's Hospital", image: pd42 },
    { name: "Dr. Lokesh Lingappa", experience: "30 years", hospital: "Rainbow Children's Hospital", image: pd43 },
    { name: "Dr. Rajbahadur Singh", experience: "13 years", hospital: "Southern Gem Hospital", image: pd44 },
    { name: "Dr. K S Nagaraju", experience: "27 years", hospital: "Vijaya Nursing Home", image: pd45 },
    { name: "Dr. Bhavani Kalavalapalli", experience: "31 years", hospital: "Idea Clinics + 1 more", image: pd46 },
    { name: "Dr. Madhavi RS", experience: "Not mentioned", hospital: "Not mentioned", image: pd47 },
  ];
  const PediatricianList = () => {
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
          <h1 className="q">Pediatricians</h1>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {pediatricians.map((doctor, index) => (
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
  export default PediatricianList;