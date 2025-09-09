import React from 'react';
import Navbar from '../../components/navbar/Navbar';
import './LifeSavingGuides.css';

const guides = [
  {
    title: "Heart Attack",
    videoUrl: "https://youtu.be/qvf_74DM880?si=OcJ_apAMaG_HCi4v",
    image: "/src/pages/life/img/maxresdefault.jpg",
    info: "If someone shows signs of a heart attack (chest pain, breathlessness, sweating), call emergency services immediately. Make the person sit comfortably, loosen tight clothes, and if possible, give aspirin (unless allergic)."
  },
  {
    title: "Drowning",
    videoUrl: "https://youtu.be/v64XdbQlTiA?si=r3g4xDEams5yPsWl",
    image: "/src/pages/life/img/images.jpeg",
    info: "Remove the person from water, check breathing, start CPR if needed. Lay them on their side if breathing resumes to avoid choking. Call for help urgently."
  },
  {
    title: "Snake Bite",
    videoUrl: "https://youtu.be/nH8o-bgwo_g?si=USy0xzi4l4iY0XOy",
    image: "/src/pages/life/img/download.jpeg",
    info: "Keep the person calm and still. Immobilize the bitten limb and keep it lower than the heart. Do not cut or suck the wound. Reach a hospital immediately."
  },
  {
    title: "Seizures",
    videoUrl: "https://youtu.be/Ovsw7tdneqE?si=dkMd2A8jAM3znEXy",
    image: "/src/pages/life/img/hq720.jpg",
    info: "Move dangerous objects away. Cushion the head. Don’t restrain them or put anything in their mouth. Once it stops, turn the person on their side."
  },
  {
    title: "Blood Loss",
    videoUrl: "https://youtu.be/5GVYiD0WzaE?si=rgmWoAI5M1fw_RIH",
    image: "/src/pages/life/img/images2.png",
    info: "Apply direct pressure on the wound using clean cloth. Keep the injured limb elevated if possible. Call emergency help if bleeding doesn’t stop quickly."
  },
  {
    title: "Broken Leg",
    videoUrl: "https://youtu.be/xDG5pRw_kUg?si=16IIRB6fqSmoH3Qe",
    image: "/src/pages/life/img/man-with-broken-leg-cartoon-illustration-hospital-care-accident-consequences-vector-illustration-2BGKXN0.jpg",
    info: "Keep the leg still, do not move unnecessarily. Use a splint or stick to immobilize if you need to transport. Elevate and apply cold pack if swelling."
  },
  {
    title: "Road Accident",
    videoUrl: "https://youtu.be/fEWeeZh7Pss?si=r_N6Uh88M2tnN0YJ",
    image: "/src/pages/life/img/download (1).jpeg",
    info: "Ensure your own safety first. Call for ambulance. Do not move the victim unless necessary. Stop any severe bleeding using cloth. Check breathing."
  }
];

const LifeSavingGuides = () => {
  return (
    <>
      <Navbar />
      <div className="guides-container">
        <h1 className="title">🩺 How to Save a Life — Emergency Scenarios</h1>
        {guides.map((guide, index) => (
          <div key={index} className="guide-card">
            <h2>{guide.title}</h2>

            <div className="thumbnail-wrapper" onClick={() => window.open(guide.videoUrl, "_blank")}>
              <img
                src={guide.image}
                alt={guide.title}
                className="video-thumbnail"
              />
              <img
                src="/src/pages/life/img/images.png"
                alt="Play"
                className="play-icon"
              />
            </div>

            <p className="info">{guide.info}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default LifeSavingGuides;
