import React from 'react'
import Navbar from './components/navbar/Navbar'
import {BrowserRouter as Router,Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import { SignIn, SignUp, UserButton, SignedIn, SignedOut } from '@clerk/clerk-react';
import'./Auth.css';
import Chatbot from './components/chatbot/ChatBot';
import AmbulanceService from './components/ambulance/AmbulanceService';
import Doctors from './pages/Doctors/Doctors';
import Cardiologist from './pages/Cardiologist/Cardiologist';
import NeurologistList from './components/NeurologistList/NeurologistList';
import GeneralPhysicianList from './pages/General physician/General';
import PediatricianList from './pages/Pediatrician/Pedatrician';
import DermatologistList from './pages/Dermatologist/Dermatologist';
import OrthoSurgeonList from './pages/OrthoSurgen/OrthoSurgen';
import PsychiatristList from './pages/psychiatrists/Psychiatrists';
import RadiologistList from './pages/Radiologist/Radiologist';
import EndocrinologistList from './pages/endocrinologist/Endocrinologist';
import GastroenterologistList from './pages/gastroentrologist/Gastroentrologist';
import OncologistList from './pages/oncologist/Oncologist';
import OtolaryngologistList from './pages/otolaryngologist/Otolaryngologist';
import NephrologistList from './pages/nephrologist/Nephrologist';
import RheumatologistList from './pages/rheumatologist/Rheumatologist';
import UrologistList from './pages/urologist/Urologist';
import HematologistList from './pages/hematologist/Hematologist';
import AmbulanceList from './pages/Ambul/Ambulance';
import AppointmentPage from './pages/Appointment/Appointment';
import MedicalHistoryForm from './pages/details/Details';
import LifeSavingGuides from './pages/life/SaveLife';
 

const authAppearance = {
  elements: {
    rootBox: {
      width: "400px",
      margin: "auto",
      padding: "20px",
      borderRadius: "8px",
      background: "white",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    },
  },
};


const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/appointment' element={<AppointmentPage/>} />
        <Route path='/Doctors' element={<Doctors/>} />
        <Route path="/cardiologist" element={<Cardiologist />} />
        <Route path="/neurologist" element={<NeurologistList/>} />
        <Route path="/generalphysician" element={<GeneralPhysicianList/>} />
        <Route path="/pediatrician" element={<PediatricianList/>} />
        <Route path="/dermatologist" element={<DermatologistList/>} />
        <Route path="/psychiatrist" element={<PsychiatristList/>} />
        <Route path="/radiologist" element={<RadiologistList/>} />
        <Route path="/endocrinologist" element={<EndocrinologistList/>} />
        <Route path="/gastroenterologist" element={<GastroenterologistList/>} />
        <Route path="/oncologist" element={<OncologistList/>} />
        <Route path="/firstaid" element={<LifeSavingGuides/>} />
        <Route path="/nephrologist" element={<NephrologistList/>} />
        <Route path="/rheumatologist" element={<RheumatologistList/>} />
        <Route path="/urologist" element={<UrologistList/>} />
        <Route path="/ambulance" element={<AmbulanceList/>} />
        <Route path="/hematologist" element={<HematologistList/>} />
        <Route path="/orthopedicsurgeon" element={<OrthoSurgeonList/>} />
        <Route path="/otolaryngologist(entspecialist)" element={<OtolaryngologistList/>} />
        <Route path="/details" element={<MedicalHistoryForm/>} />
        <Route path='/login' element={<SignIn appearance={authAppearance} />} />
        <Route path='/signup' element={<SignUp appearance={authAppearance} />} />
      </Routes>
      <Chatbot/>
      <AmbulanceService/>
    </Router>
    </>
  )
}

export default App




