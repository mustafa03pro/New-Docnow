import React from 'react'
import ambulance from './Gemini_Generated_Image_fc19rffc19rffc19.jpeg'
import ai from './Gemini_Generated_Image_b4bdrmb4bdrmb4bd.jpeg'
import privacy from './Gemini_Generated_Image_tutrjmtutrjmtutr.jpeg'
import './Services.css'


const Services = () => {
  return (
    <>
    <div className='card' style={{ textAlign: "center", padding: "10px",  }}>
    <h1 style={{ fontSize: "32px", textDecoration: "underline", fontWeight: "bold", letterSpacing: "2px", width: "70%", margin: "0 auto 40px" }}>
      Our Services
    </h1>
    <div  style={{ display: "flex", justifyContent: "center", gap: "150px", flexWrap: "wrap" }}>
      <div className='patte' style={{ width: "300px", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
        <h2 style={{padding: "0px 0px 10px 0px"}}>Ambulance Service</h2>
        <img src={ambulance} alt="Ambulance Service" style={{ width: "100%", height: "250px",  objectFit: "cover", padding: "0px 0px 10px 0px", borderRadius: "5px" }} />
        <p>We have a comprehensive database of all ambulance service providers in Hyderabad, ensuring quick access to emergency medical transportation whenever needed.</p>
      </div>
      <div className='patte'  style={{ width: "300px", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
        <h2 style={{padding: "0px 0px 10px 0px"}}>Gemini AI</h2>
        <img src={ai} alt="Gemini AI" style={{ width: "100%", height: "250px", objectFit: "cover", padding: "0px 0px 10px 0px", borderRadius: "5px" }} />
        <p>Our AI-powered chatbot helps users check symptoms, get preliminary diagnoses, and access reliable health advice instantly.</p>
      </div>
      <div className='patte'  style={{ width: "300px", padding: "20px", border: "1px solid #ddd", borderRadius: "10px",  boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
        <h2 style={{padding: "0px 0px 10px 0px"}}>Secured</h2>
        <img src={privacy} alt="Secured" style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "5px", padding: "0px 0px 10px 0px" }} />
        <p>Our platform is built with top-tier security protocols, ensuring your data remains safe and protected at all times.</p>
      </div>
    </div>
  </div>
  
  </>
  )
}

export default Services