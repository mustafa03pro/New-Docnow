import React from "react";
import { useNavigate } from "react-router-dom";
import './Ambulance.css'

const AmbulanceService = () => {
  const navigate = useNavigate();

  return (
    <div
      className="ambulance-service"
      onClick={() => navigate("/ambulance")}
    >
      🚑 
    </div>
  );
};

export default AmbulanceService;