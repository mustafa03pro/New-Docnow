import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"

import ur1 from './uroimg/ur1.webp';
import ur2 from './uroimg/ur2.webp';
import ur3 from './uroimg/ur3.webp';
import ur4 from './uroimg/ur4.webp';
import ur5 from './uroimg/ur5.png';
import ur6 from './uroimg/ur6.webp';
import ur7 from './uroimg/ur7.webp';
import ur8 from './uroimg/ur8.webp';
import ur9 from './uroimg/ur9.webp';
import ur10 from './uroimg/ur10.webp';
import ur11 from './uroimg/ur11.webp';
import ur12 from './uroimg/ur12.webp';
import ur13 from './uroimg/ur13.webp';
import ur14 from './uroimg/ur14.webp';
import ur15 from './uroimg/ur15.webp';
import ur16 from './uroimg/ur16.webp';
import ur17 from './uroimg/ur17.webp';
import ur18 from './uroimg/ur18.webp';
import ur19 from './uroimg/ur19.webp';
import ur20 from './uroimg/ur20.webp';
import ur21 from './uroimg/ur21.webp';
import ur22 from './uroimg/ur22.webp';

const urologists = [
  { name: "Dr. Koushik Amancharla", experience: "15 years", hospital: "Medicover Hospitals, Hitech City, Hyderabad", image: ur1 },
  { name: "Dr. Lalitha K", experience: "38 years", hospital: "Medicover Woman Child Hospitals, Hitech City", image: ur2 },
  { name: "Dr. Faizulla Khan", experience: "18 years", hospital: "Integro Hospital, Hyderabad", image: ur3 },
  { name: "Dr. Akkinapelli Santhosh Kumar", experience: "17 years", hospital: "Lux Hospitals, Madhapur, Hyderabad", image: ur4 },
  { name: "Dr. Gopichand's KUA Clinic", experience: "26 years", hospital: "KUA Clinic, Secunderabad", image: ur5 },
  { name: "Dr. G.V. Rajgopal", experience: "33 years", hospital: "Amor Hospitals, Kukatpally, Hyderabad", image: ur6 },
  { name: "Dr. A V Ravi Kumar", experience: "37 years", hospital: "Medicover Hospitals, Hitech City, Hyderabad", image: ur7 },
  { name: "Dr. Kammela Sreedhar", experience: "39 years", hospital: "Kidney, Andrology, Sexology, Gyn, Infertility & IVF Hospital, Mehdipatnam, Hyderabad", image: ur8 },
  { name: "Dr. Rama Sanjay Y", experience: "34 years", hospital: "Aster Prime Hospital, Ameerpet, Hyderabad", image: ur9 },
  { name: "Dr. Raghuveer Karne", experience: "16 years", hospital: "Oasis Fertility, Dilsukhnagar, Hyderabad", image: ur10 },
  { name: "Dr. C Raveendra Reddy", experience: "23 years", hospital: "Urology, Andrology & Kidney Care Clinic, Chanda Nagar, Hyderabad", image: ur11 },
  { name: "Dr. Rajendar Reddy", experience: "22 years", hospital: "Aster Prime Hospital, Ameerpet, Hyderabad", image: ur12 },
  { name: "Dr. V. Sasanka", experience: "29 years", hospital: "AURUM Men's Health, Manikonda, Hyderabad", image: ur13 },
  { name: "Dr. P Naveen Kumar", experience: "17 years", hospital: "Ritvik Kidney Centre And Androcare, Habsiguda, Hyderabad", image: ur14 },
  { name: "Dr. Sourabh Reddy", experience: "11 years", hospital: "Orene Uro-Andro Care, Nagole, Hyderabad", image: ur15 },
  { name: "Dr. Rahul Reddy", experience: "22 years", hospital: "Androcare Institute Of Andrology & Men's Health, Jubilee Hills, Hyderabad", image: ur16 },
  { name: "Dr. B. Surendra Reddy", experience: "17 years", hospital: "Androcare Institute Of Andrology & Men's Health, Jubilee Hills, Hyderabad", image: ur17 },
  { name: "Dr. Paul Naveen M", experience: "25 years", hospital: "Apollo Clinic, Manikonda, Hyderabad", image: ur18 },
  { name: "Dr. Avinash Gottumukkala", experience: "14 years", hospital: "Goutam Hospitals Gachibowli, Hyderabad", image: ur19 },
  { name: "Dr. Vinay Ausekar", experience: "11 years", hospital: "Germanten Hospitals, Attapur, Hyderabad", image: ur20 },
  { name: "Dr. Daxay Manojbhai Lakhani", experience: "14 years", hospital: "Apollo Medical Centre, Kondapur, Hyderabad", image: ur21 },
  { name: "Dr. Ch Ram Prasad", experience: "15 years", hospital: "Apollo Clinic, Manikonda, Hyderabad", image: ur22 }
];

const UrologistList = () => {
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
        <h1 className="q">Urologists</h1>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
          {urologists.map((doctor, index) => (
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

export default UrologistList;
