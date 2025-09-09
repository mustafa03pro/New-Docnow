import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar"

import doctor1 from "./cardimg/promod.webp";
import doctor2 from "./cardimg/sri.webp";
import doctor3 from "./cardimg/anil.webp";
import doctor4 from "./cardimg/balaji.webp";
import doctor5 from "./cardimg/krishna.webp";
import doctor6 from "./cardimg/nithin.webp";
import doctor7 from "./cardimg/sharat.webp";
import doctor8 from "./cardimg/sivaprasad.webp";
import doctor9 from "./cardimg/sadanand.webp";
import doctor10 from "./cardimg/kumar.webp";
import doctor11 from "./cardimg/premchand.webp";
import doctor12 from "./cardimg/kondalrao.webp";
import doctor13 from "./cardimg/shivaprasad.webp";
import doctor14 from "./cardimg/default.png";
import doctor15 from "./cardimg/sampath.webp";
import doctor16 from "./cardimg/harshavardhan.webp";
import doctor17 from "./cardimg/bharavi.webp";
import doctor18 from "./cardimg/loknath.webp";
import doctor19 from "./cardimg/imran.webp";
import doctor20 from "./cardimg/default.png";
import doctor21 from "./cardimg/default.png";
import doctor22 from "./cardimg/wasif.webp";
import doctor23 from "./cardimg/surapaneni.webp";
import doctor24 from "./cardimg/lalith.webp";
import doctor25 from "./cardimg/lankakrishna.webp";
import doctor26 from "./cardimg/bharathreddy.webp";
import doctor27 from "./cardimg/venkatarayudu.webp";
import doctor28 from "./cardimg/sairavi.webp";
import doctor29 from "./cardimg/vinothkumar.webp";
import doctor30 from "./cardimg/seshivardhan.webp";
import doctor31 from "./cardimg/venkataneeladrivaram.webp";
import doctor32 from "./cardimg/arunkumar.webp";
import doctor33 from "./cardimg/ravindraamujuru.webp";
import doctor34 from "./cardimg/sravankumar.webp";
import doctor35 from "./cardimg/ganeshmathan.webp";
import doctor36 from "./cardimg/triptideb.webp";
import doctor37 from "./cardimg/ramakrishnajanapati.webp";
import doctor38 from "./cardimg/shilipimohan.webp";
import doctor39 from "./cardimg/sujitkumar.webp";
import doctor40 from "./cardimg/bjayanti.webp";
import doctor41 from "./cardimg/ramyap.webp";
import doctor42 from "./cardimg/ajitkumar.webp";
import doctor43 from "./cardimg/kirantejavarigonda.webp";

import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";

const doctors = [
  { name: "Dr. Pramod Kumar Dhar", hospital: "Virinchi Hospitals", experience: "25 years", image: doctor1 },
  { name: "Dr. P Sridhar", hospital: "Medicover Hospitals", experience: "24 years", image: doctor2 },
  { name: "Dr. Anil Krishna Gundala", hospital: "Medicover Hospitals", experience: "22 years", image: doctor3 },
  { name: "Dr. R. Balaji", hospital: "Medicover Hospitals", experience: "36 years", image: doctor4 },
  { name: "Dr. Krishna Prasad A R", hospital: "Medicover Hospitals", experience: "31 years", image: doctor5 },
  { name: "Dr. Nithin Annarapu", hospital: "Medicover Hospitals", experience: "19 years", image: doctor6 },
  { name: "Dr. A.Sharath Reddy", hospital: "Medicover Hospitals", experience: "19 years", image: doctor7 },
  { name: "Dr. N Siva Prasad Naidu", hospital: "Medicover Hospitals", experience: "19 years", image: doctor8 },
  { name: "Dr. T Sadanand Reddy", hospital: "Medicover Hospitals", experience: "28 years", image: doctor9 },
  { name: "Dr. Kumar Narayanan", hospital: "Medicover Hospitals", experience: "25 years", image: doctor10 },
  { name: "Dr. Premchand", hospital: "Medicover Hospitals", experience: "30 years", image: doctor11 },
  { name: "Dr. Kondal Rao", hospital: "Prathima Hospitals", experience: "29 years", image: doctor12 },
  { name: "Dr. Shiva Prasad Koyalakonda", hospital: "One Cardiac Centre", experience: "22 years", image: doctor13 },
  { name: "Dr. Sudheer Kumar", hospital: "Virinchi Hospitals", experience: "21 years", image: doctor14 },
  { name: "Dr. Sampath Kumar", hospital: "Medicover Hospitals", experience: "49 years", image: doctor15 },
  { name: "Dr. Harsha Vardhan Reddy K", hospital: "Sravani Hospital", experience: "18 years", image: doctor16 },
  { name: "Dr. Bharavi Chunduri", hospital: "Germanten Hospitals", experience: "18 years", image: doctor17 },
  { name: "Dr. Loknath", hospital: "Medicover Hospitals", experience: "19 years", image: doctor18 },
  { name: "Dr. Imran Ul Haq", hospital: "Amor Hospitals", experience: "20 years", image: doctor19 },
  { name: "Dr. Dhabaleswar Sahoo", hospital: "Prathima Hospitals", experience: "17 years", image: doctor20 },
  { name: "Dr. P Viola Rachel", hospital: "Prathima Hospitals", experience: "16 years", image: doctor21 },
  { name: "Dr. Mohammed Wasif Azam", hospital: "Germanten Hospitals", experience: "33 years", image: doctor22 },
  { name: "Dr. Surapaneni Sasank", hospital: "Poornima Nursing Home", experience: "12 years", image: doctor23 },
  { name: "Dr. Lalith Agarwal", hospital: "Agarwal Heart Centre", experience: "16 years", image: doctor24 },
  { name: "Dr. Lanka Krishna", hospital: "Aster Prime Hospital", experience: "44 years", image: doctor25 },
  { name: "Dr. Bharath Reddy D", hospital: "Medicover Hospitals", experience: "15 years", image: doctor26 },
  { name: "Dr. Venkata Rayudu Nekkanti", hospital: "Apollo Medical Centre", experience: "49 years", image: doctor27 },
  { name: "Dr. Sai Ravi Shanker A", hospital: "Aster Prime Hospital", experience: "21 years", image: doctor28 },
  { name: "Dr. V Vinoth Kumar", hospital: "Dr. Vinoth's Heart Centre", experience: "22 years", image: doctor29 },
  { name: "Dr. Seshivardhan Janjirala", hospital: "Prasad Hospitals", experience: "13 years", image: doctor30 },
  { name: "Dr. Venkata Neeladrivaram", hospital: "Aster Prime Hospital", experience: "40 years", image: doctor31 },
  { name: "Dr. Arun Kumar Kamisetty", hospital: "Gokul Heart And Cholesterol Clinic", experience: "14 years", image: doctor32 },
  { name: "Dr. Ravindra Amujuru", hospital: "Apollo Clinic", experience: "19 years", image: doctor33 },
  { name: "Dr. Sravan Kumar V", hospital: "Prasad Hospital", experience: "13 years", image: doctor34 },
  { name: "Dr. Ganesh Mathan", hospital: "Mathan's Medical Centre", experience: "28 years", image: doctor35 },
  { name: "Dr. Tripti Deb", hospital: "Apollo Clinic", experience: "48 years", image: doctor36 },
  { name: "Dr. Ramakrishna Janapati", hospital: "Idea Clinics", experience: "11 years", image: doctor37 },
  { name: "Dr. Shilpi Mohan", hospital: "Apollo Clinic", experience: "25 years", image: doctor38 },
  { name: "Dr. Sujit Kumar Tripathy", hospital: "Gaman Multispecialist Hospital", experience: "17 years", image: doctor39 },
  { name: "Dr. B Jaynathi", hospital: "Apollo Clinic", experience: "28 years", image: doctor40 },
  { name: "Dr. Ramya P", hospital: "PSR Heart Care", experience: "13 years", image: doctor41 },
  { name: "Dr. Ajit Kumar Patnaik", hospital: "Idea Clinics", experience: "17 years", image: doctor42 },
  { name: "Dr. Kiran Teja Varigonda", hospital: "Apollo Clinic", experience: "13 years", image: doctor43 }
];

const Cardiologist = () => {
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
      <div
        className="carps"
        style={{
          position:"relative",
          top:"20px",
          paddingTop: "400px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "24px",
          minHeight: "100vh",
        }}
      >
        <h1 className="q">CARDIOLOGIST</h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          {doctors.map((doctor, index) => (
            <div
              key={index}
              style={{
                padding: "16px",
                width: "250px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            >
              <img
                src={doctor.image}
                alt={doctor.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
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
                    cursor: "pointer",
                  }}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showScheduler && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div style={{ background: "black", color:"white", borderRadius: "10px", padding: "2rem", position: "relative",bottom:"80px", width: "80%", maxWidth: "800px" }}>
            <AppointmentScheduler doctor={selectedDoctor} onClose={closeScheduler}/>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Cardiologist;
