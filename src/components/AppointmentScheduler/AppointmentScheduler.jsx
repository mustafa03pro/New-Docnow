import React, { useState, useEffect } from 'react';
import { useUser, useClerk } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AppointmentScheduler = ({ doctor, onClose, isFromDoctorCards = false, onRescheduleComplete }) => {
  const { user, isSignedIn } = useUser();
  const { redirectToSignIn } = useClerk();
  const navigate = useNavigate();

  const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [medicalHistoryFile, setMedicalHistoryFile] = useState(null);

  const now = new Date();
  const currentHour = now.getHours();

  const getWeekdays = () => {
    const weekdays = [];
    let date = new Date();
    while (weekdays.length < 5) {
      const day = date.getDay();
      if (day >= 1 && day <= 5) weekdays.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return weekdays;
  };

  const weekdays = getWeekdays();

  const isPastTimeToday = (slotHour) => slotHour <= currentHour;

  const convertTo24Hour = (slot) => {
    const hour = parseInt(slot);
    const isPM = slot.includes('PM');
    return isPM && hour !== 12 ? hour + 12 : (!isPM && hour === 12 ? 0 : hour);
  };

  const handleSelect = (day, slot) => {
    const hour24 = convertTo24Hour(slot);
    if (day.toDateString() === now.toDateString() && isPastTimeToday(hour24)) return;
    setSelectedDay(day);
    setSelectedSlot(slot);
    setShowPaymentOptions(true);
  };

  const saveToLocalStorage = (appointmentDetails) => {
    const key = `${user.id}-appointments`;
    const existing = JSON.parse(localStorage.getItem(key)) || [];
    const updated = [...existing, appointmentDetails];
    localStorage.setItem(key, JSON.stringify(updated));
    console.log("✅ Saved to localStorage under key:", key, updated);
  };

  const saveToServer = async (appointmentDetails) => {
    try {
      await axios.post('http://localhost:5000/api/appointments', {
        ...appointmentDetails,
        userId: user.id,
        userEmail: user?.primaryEmailAddress?.emailAddress,
        userName: user?.fullName
      });
      console.log('✅ Saved to server');
    } catch (error) {
      console.error('❌ Server error:', error);
    }
  };

  const moveToHistory = (appointment) => {
    const historyKey = `${user.id}-appointment-history`;
    const existingHistory = JSON.parse(localStorage.getItem(historyKey)) || [];
    const updatedHistory = [...existingHistory, appointment];
    localStorage.setItem(historyKey, JSON.stringify(updatedHistory));
    console.log("📦 Moved to history:", appointment);
  };

  const handleBooking = (paymentMode) => {
    const appointmentDetails = {
      doctorName: doctor.name,
      hospital: doctor.hospital,
      specialty: doctor.specialty,
      experience: doctor.experience,
      time: selectedSlot,
      date: selectedDay.toDateString(),
      paymentMode,
      status: 'Confirmed',
      medicalHistoryFileName: medicalHistoryFile ? medicalHistoryFile.name : null,
    };

    const saveAndRedirect = async () => {
      saveToLocalStorage(appointmentDetails);
      await saveToServer(appointmentDetails);
      if (onRescheduleComplete) onRescheduleComplete(appointmentDetails);
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
        if (!onRescheduleComplete) navigate('/appointment');
        else onClose();
      }, 2000);
    };

    if (paymentMode === 'advance') {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        const options = {
          key: 'rzp_test_1LqTGqsjrWUyX3',
          amount: 100000,
          currency: 'INR',
          name: 'DocNow',
          description: 'Doctor Appointment',
          handler: () => saveAndRedirect(),
          prefill: {
            name: user?.fullName,
            email: user?.primaryEmailAddress?.emailAddress,
          },
          theme: { color: '#4caf50' },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      };
      document.body.appendChild(script);
    } else {
      saveAndRedirect();
    }
  };

  const handleCancel = () => {
    setShowLoading(true);
    setTimeout(() => {
      setShowLoading(false);
      alert('Appointment canceled. Refund within 5-7 business days.');
      onClose();
    }, 5000);
  };

  const handleReschedule = () => {
    const key = `${user.id}-appointments`;
    const existing = JSON.parse(localStorage.getItem(key)) || [];
    const updatedAppointments = existing.filter((a) => a.doctorName !== doctor.name);
    localStorage.setItem(key, JSON.stringify(updatedAppointments));
    console.log("🔄 Rescheduled, removed old appointment");
    setSelectedSlot(null);
    setSelectedDay(null);
    setShowPaymentOptions(false);
  };

  useEffect(() => {
    if (!isSignedIn) return;
    const key = `${user.id}-appointments`;
    const existing = JSON.parse(localStorage.getItem(key)) || [];
    const today = new Date();
    const updatedAppointments = [];
    existing.forEach((appointment) => {
      const appointmentDate = new Date(appointment.date);
      if (appointmentDate < today) moveToHistory(appointment);
      else updatedAppointments.push(appointment);
    });
    localStorage.setItem(key, JSON.stringify(updatedAppointments));

    console.log("📖 Current Appointments after cleanup:", updatedAppointments);

  }, [user, isSignedIn]);

  // Debug function to view local storage appointments
  const logAllAppointments = () => {
    if (!isSignedIn) return;
    const key = `${user.id}-appointments`;
    const data = JSON.parse(localStorage.getItem(key)) || [];
    console.log("📦 Appointments in localStorage:", data);
  };

  useEffect(() => {
    logAllAppointments();
  }, [isSignedIn]);

  if (!isSignedIn) {
    return (
      <div style={{ padding: '3rem', background: 'black', color: 'white' }}>
        <h2>Please sign in to book an appointment.</h2>
        <button
          onClick={() => redirectToSignIn()}
          style={{
            padding: '10px 20px',
            background: '#4caf50',
            border: 'none',
            borderRadius: '6px',
            color: 'white',
            cursor: 'pointer',
            marginTop: '1rem'
          }}
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: "relative", background: "black", color: 'white', top: isFromDoctorCards ? "0px" : "220px", padding: '3rem' }}>
      <button onClick={onClose} style={{ position: "absolute", top: "10px", right: "10px", background: "black", color: "white", border: "none", fontSize: "20px" }}>×</button>
      <h2>Select an Appointment Day and Time</h2>
      <p><strong>Doctor:</strong> {doctor?.name}</p>

      {weekdays.map((day) => (
        <div key={day.toDateString()} style={{ marginBottom: '2rem' }}>
          <h3>{day.toDateString()}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
            {timeSlots.map((slot) => {
              const hour24 = convertTo24Hour(slot);
              const isToday = day.toDateString() === now.toDateString();
              const disabled = isToday && isPastTimeToday(hour24);
              const isSelected = selectedSlot === slot && selectedDay?.toDateString() === day.toDateString();
              return (
                <button
                  key={slot}
                  onClick={() => handleSelect(day, slot)}
                  disabled={disabled}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: disabled ? '#eee' : isSelected ? '#4caf50' : '#fff',
                    color: disabled ? '#999' : isSelected ? '#fff' : '#000',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                  }}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {selectedSlot && selectedDay && showPaymentOptions && (
        <div style={{ marginTop: '2rem' }}>
          <p>Choose payment method:</p>
          <input type="file" accept="application/pdf" onChange={(e) => setMedicalHistoryFile(e.target.files[0])} style={{ display: 'block', margin: '1rem 0' }} />
          <button onClick={() => handleBooking('advance')} style={{ padding: '10px 20px', marginRight: '10px', backgroundColor: '#4caf50', color: 'white' }}>Pay in Advance</button>
          <button onClick={() => handleBooking('clinic')} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white' }}>Pay at Clinic</button>
          <button onClick={handleCancel} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', marginLeft: '10px' }}>Cancel</button>
        </div>
      )}

      {showConfirmation && <div style={{ marginTop: '2rem', color: '#4caf50' }}>✅ Appointment confirmed!</div>}
      {showLoading && <div style={{ marginTop: '2rem', color: '#ffa500' }}>⏳ Cancelling... Please wait.</div>}
    </div>
  );
};

export default AppointmentScheduler;
