import React from "react";
import Dentist from "./360_F_101115361_PBmeAEUeEG03qPfryVtkQWXHK8TDGeBW.jpg";
import Cardio from "./cardiology-hand-drawn-modern-brush-lettering-text-vector-27133623.jpg";
import Neuro from "./images.jpeg";
import Ent from "./logo-for-otolaryngology-clinics-ent-doctor-vector-36260084.jpg";
import ortho from './images.png'
import endo from './1e3295201302249.Y3JvcCwxMDkwLDg1Myw0MTUsMTEz.png'
import phys from './gradient-mental-health-logo_23-2148820803.avif'
import onco from './oncology-linear-pictogram-branch-medicine-260nw-2425934901.webp'
import derma from './attachment_125575983.jpeg'
import radio from './nuclear-medicine-abstract-logo-sample-260nw-1657174591.webp'
import uro from './360_F_386245255_S7LfErWMw4aEiGMYqIRdq7HxjfV189sQ.jpg'
import "./Marquee.css";

const Marquee = () => {
  return (
    <div className="marq">
      <marquee className="ayan" behavior="scroll" direction="left" scrollamount="5">
        <div className="logo-wrapper"><img src={Dentist} alt="Dentist" /></div>
        <div className="logo-wrapper"><img src={Cardio} alt="Cardiology" /></div>
        <div className="logo-wrapper"><img src={Neuro} alt="Neurology" /></div>
        <div className="logo-wrapper"><img src={Ent} alt="ENT" /></div>
        <div className="logo-wrapper"><img src={ortho} alt="ortho" /></div>
        <div className="logo-wrapper"><img src={endo} alt="endo" /></div>
        <div className="logo-wrapper"><img src={onco} alt="onco" /></div>
        <div className="logo-wrapper"><img src={derma} alt="derma" /></div>
        <div className="logo-wrapper"><img src={radio} alt="radio" /></div>
        <div className="logo-wrapper"><img src={uro} alt="uro" /></div>
        
      </marquee>
    </div>
  );
};

export default Marquee;
