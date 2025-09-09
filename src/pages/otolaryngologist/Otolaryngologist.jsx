import React, { useState } from "react";
import Footer from "../../components/footer/Footer";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";
import Navbar from "../../components/navbar/Navbar"
import ol1 from './entimg/ol1.webp';
import ol2 from './entimg/ol2.webp';
import ol3 from './entimg/ol3.webp';
import ol4 from './entimg/ol4.webp';
import ol5 from './entimg/ol5.webp';
import ol6 from './entimg/ol6.webp';
import ol7 from './entimg/ol7.webp';
import ol8 from './entimg/ol8.webp';
import ol9 from './entimg/ol9.webp';
import ol10 from './entimg/ol10.webp';
import ol11 from './entimg/ol11.webp';
import ol12 from './entimg/ol12.webp';
import ol13 from './entimg/ol13.webp';
import ol14 from './entimg/ol14.webp';
import ol15 from './entimg/ol15.webp';
import ol16 from './entimg/ol16.webp';

const otolaryngologists = [
    { name: "Dr. Dheeraj Kumar Jonnalagadda", experience: "11 years", hospital: "Virinchi Hospitals, +1 more", image: ol1 },
    { name: "Dr. N. Rajasekharam", experience: "26 years", hospital: "Aster Prime Hospital, +1 more", image: ol2 },
    { name: "Dr. Nalluri Avinash", experience: "9 years", hospital: "Redefine Plastic and Cosmetic Surgery Center, +2 more", image: ol3 },
    { name: "Dr. G Shravani", experience: "12 years", hospital: "DSK Multispeciality ENT Hospital", image: ol4 },
    { name: "Dr. Dushyanth Ganesuni", experience: "17 years", hospital: "Continental Hospitals", image: ol5 },
    { name: "Dr. Arsheed Hussain Hakeem", experience: "24 years", hospital: "Apollo Hospitals", image: ol6 },
    { name: "Dr. Ahmed Abdul Khabeer", experience: "24 years", hospital: "Olive Hospital, +1 more", image: ol7 },
    { name: "Dr. Hemanth Kumar Nemade", experience: "11 years", hospital: "Basavatarakam Indo American Cancer Hospital & Research Institute", image: ol8 },
    { name: "Dr. B. Vamshi Krishna", experience: "18 years", hospital: "Cresta ENT Specialty Clinic, +1 more", image: ol9 },
    { name: "Dr. V.S. Srinath", experience: "27 years", hospital: "Svastikaa ENT Clinic", image: ol10 },
    { name: "Dr. Rahul Kumar", experience: "14 years", hospital: "Cyber ENT, Head & Neck Center", image: ol11 },
    { name: "Dr. Prawahar Chiluveru", experience: "15 years", hospital: "Scope ENT Clinic", image: ol12 },
    { name: "Dr. Avinash Chaitanya", experience: "15 years", hospital: "Tapadia Diagnostic Centre, +1 more", image: ol13 },
    { name: "Dr. Pradeep Keshri", experience: "22 years", hospital: "KIMS BiBi Hospital, +1 more", image: ol14 },
    { name: "Dr. M Vamshi Krishna", experience: "14 years", hospital: "UDBHAVA HOSPITALS", image: ol15 },
    { name: "Dr. K. Sushma", experience: "12 years", hospital: "Sushma ENT & Children's Clinic, +1 more", image: ol16 }
  ];

  const OtolaryngologistList = () => {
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
                <h1 className="q">Otolaryngologists(ENT Specialist)</h1>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
                    {otolaryngologists.map((doctor, index) => (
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

export default OtolaryngologistList;
  