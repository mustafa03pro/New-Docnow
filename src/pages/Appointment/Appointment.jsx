import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import Navbar from "../../components/navbar/Navbar";
import AppointmentScheduler from "../../components/AppointmentScheduler/AppointmentScheduler";

const AppointmentPage = () => {
  const { user } = useUser();
  const [localAppointments, setLocalAppointments] = useState([]);
  const [rescheduleDetails, setRescheduleDetails] = useState(null);
  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchLocalAppointments();
    }
  }, [user]);

  const fetchLocalAppointments = () => {
    const localKey = user.id + "-appointments";
    const stored = JSON.parse(localStorage.getItem(localKey)) || [];

    const now = new Date();
    const upcoming = [];

    stored.forEach((appt) => {
      const apptDateTime = new Date(`${appt.date} ${appt.time}`);
      if (apptDateTime > now) {
        upcoming.push(appt);
      }
    });

    localStorage.setItem(localKey, JSON.stringify(upcoming));
    setLocalAppointments(upcoming);
  };

  const handleReschedule = (appointment) => {
    setRescheduleDetails(appointment);
  };

  const handleRescheduleComplete = (oldAppointment, newAppointment) => {
    const key = user.id + "-appointments";
    const updated = localAppointments
      .filter((a) => a !== oldAppointment)
      .concat(newAppointment);

    localStorage.setItem(key, JSON.stringify(updated));
    setLocalAppointments(updated);
    setRescheduleDetails(null);
  };

  const handleCancel = (appointment) => {
    setShowCancelPopup({
      appointment,
      message:
        appointment.paymentMode === "advance"
          ? "Refund will be processed in 2-7 business days."
          : "Appointment canceled successfully.",
    });
  };

  const confirmCancel = () => {
    setCancelLoading(true);
    setTimeout(() => {
      const key = user.id + "-appointments";
      const updated = localAppointments.filter(
        (a) => a !== showCancelPopup.appointment
      );
      localStorage.setItem(key, JSON.stringify(updated));
      setLocalAppointments(updated);
      setCancelLoading(false);
      setShowCancelPopup(false);
    }, 3000);
  };

  // Custom Spinner component
  const Spinner = () => (
    <div
      style={{
        border: "6px solid #f3f3f3",
        borderTop: "6px solid red",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        animation: "spin 1s linear infinite",
      }}
    />
  );

  // Inject CSS keyframes for spinner
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem" }}>
        <h1>Your Appointments</h1>

        <h2 style={{ marginTop: "2rem" }}>Confirmed Appointments</h2>
        {localAppointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          localAppointments.map((appt, index) => (
            <div
              key={index}
              style={{
                background: "#f0f0f0",
                padding: "1rem",
                margin: "1rem 0",
                borderRadius: "8px",
              }}
            >
              <h3>{appt.doctorName || appt.doctor}</h3>
              <p>Hospital: {appt.hospital}</p>
              <p>Date: {appt.date}</p>
              <p>Time: {appt.time}</p>
              <p>Payment Mode: {appt.paymentMode}</p>
              <p>Specialty: {appt.specialty}</p>
              <div style={{ marginTop: "1rem" }}>
                <button
                  onClick={() => handleCancel(appt)}
                  style={{
                    padding: "8px 14px",
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {rescheduleDetails && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div style={{ width: "90%", maxWidth: "600px" }}>
            <AppointmentScheduler
              doctor={{
                name: rescheduleDetails.doctorName || rescheduleDetails.doctor,
                hospital: rescheduleDetails.hospital,
                specialty: rescheduleDetails.specialty,
              }}
              isFromDoctorCards={false}
              onClose={() => setRescheduleDetails(null)}
              onRescheduleComplete={(newAppointment) =>
                handleRescheduleComplete(rescheduleDetails, newAppointment)
              }
            />
          </div>
        </div>
      )}

      {showCancelPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.8)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          {cancelLoading ? (
            <>
              <Spinner />
              <p style={{ fontSize: "1.25rem", marginTop: "1rem" }}>
                Processing Cancellation...
              </p>
            </>
          ) : (
            <>
              <p style={{ fontSize: "1.25rem" }}>{showCancelPopup.message}</p>
              <button
                onClick={confirmCancel}
                style={{
                  marginTop: "1rem",
                  padding: "10px 20px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Confirm Cancel
              </button>
              <button
                onClick={() => setShowCancelPopup(false)}
                style={{
                  marginTop: "1rem",
                  padding: "10px 20px",
                  background: "#ccc",
                  color: "black",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AppointmentPage;
