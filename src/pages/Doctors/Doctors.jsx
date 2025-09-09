import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import dd from './Gemini_Generated_Image_2518oi2518oi2518.jpeg'
import './Doctors.css'
import DoctorCards from './DoctorCards'
import DoctorCards1 from './DoctorCards1'
import DoctorCards2 from './DoctorCards2'
import DoctorCards3 from './DoctorCards3'
import DoctorCards4 from './DoctorCards4'
import SpecialtyButtons from '../../components/speciality/SpecialityButtons'
import Footer from '../../components/footer/Footer'



const Doctors = () => {
  return (
    <>
    <Navbar/>
    <div className='containerDoc'>
      <img src={dd} height='600px' width='100%'  alt="" className="doct" />
      <h1 className="dhead">OUR DOCTORS:</h1>
      <p className="w">We have specialise Doctors in fields:</p>
      <p className='e'> "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic Surgeon", "Pediatrician",
  "Psychiatrist", "Radiologist",</p><p className='e'> "General Physician", "Endocrinologist", "Gastroenterologist",
  "Oncologist", "Otolaryngologist (ENT Specialist)", </p><p className='e'>"Nephrologist", "Rheumatologist", "Urologist",
  "Hematologist"</p>
    </div>
    
    <DoctorCards/>
    <br />
    <DoctorCards1/>
    <br />
    <DoctorCards2/>
    <br />
    <DoctorCards3/>
    <br />
    <DoctorCards4/>
   
    <br />
    <div className="bt">
      <h1 className='l'>FOR OTHER SPECIALIST CLICK RESPECTED BUTTONS:</h1>
      <SpecialtyButtons/></div>
      <Footer/>
    </>
  )
}

export default Doctors
