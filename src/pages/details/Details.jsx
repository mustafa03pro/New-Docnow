import React, { useState } from 'react';
import jsPDF from 'jspdf';
import './MedicalHistoryForm.css';  // Import your CSS file here
import Navbar from '../../components/navbar/Navbar';

const MedicalHistoryForm = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    speciality: '',
    symptoms: '',
    pastDiseases: '',
    medications: '',
    allergies: '',
  });

  const specialities = [
    "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic Surgeon", "Pediatrician",
    "Psychiatrist", "Radiologist", "General Physician", "Endocrinologist", "Gastroenterologist",
    "Oncologist", "Otolaryngologist (ENT Specialist)", "Nephrologist", "Rheumatologist", "Urologist",
    "Hematologist"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveToLocalStorage = () => {
    const existingData = JSON.parse(localStorage.getItem('medicalHistory')) || [];
    const updatedData = [...existingData, formData];
    localStorage.setItem('medicalHistory', JSON.stringify(updatedData));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Patient Medical History', 20, 20);
    doc.setFontSize(12);

    const content = `
    Patient Name: ${formData.patientName}
    Age: ${formData.age}
    Gender: ${formData.gender}
    Speciality: ${formData.speciality}
    Symptoms: ${formData.symptoms}
    Past Diseases: ${formData.pastDiseases}
    Current Medications: ${formData.medications}
    Allergies: ${formData.allergies}
    `;

    doc.text(content, 20, 40);
    doc.save(`${formData.patientName}_MedicalHistory.pdf`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveToLocalStorage();
    generatePDF();
    alert('Medical history saved and PDF downloaded!');
    setFormData({
      patientName: '',
      age: '',
      gender: '',
      speciality: '',
      symptoms: '',
      pastDiseases: '',
      medications: '',
      allergies: '',
    });
  };

  return (
    <>
    <Navbar/>
    <div className="form-container">
      <h2 className="form-title">📝 Medical History Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input type="text" name="patientName" value={formData.patientName} onChange={handleChange} required />

        <label>Age</label>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />

        <label>Gender</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Speciality</label>
        <select name="speciality" value={formData.speciality} onChange={handleChange} required>
          <option value="">Select Speciality</option>
          {specialities.map((spec, idx) => (
            <option key={idx} value={spec}>{spec}</option>
          ))}
        </select>

        <label>Symptoms</label>
        <textarea name="symptoms" value={formData.symptoms} onChange={handleChange} required />

        <label>Past Diseases</label>
        <textarea name="pastDiseases" value={formData.pastDiseases} onChange={handleChange} />

        <label>Current Medications</label>
        <textarea name="medications" value={formData.medications} onChange={handleChange} />

        <label>Allergies</label>
        <textarea name="allergies" value={formData.allergies} onChange={handleChange} />

        <button type="submit">Save & Download PDF</button>
      </form>
    </div>
    </>
  );
};

export default MedicalHistoryForm;
