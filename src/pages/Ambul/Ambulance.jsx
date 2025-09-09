import React from "react";
import Footer from "../../components/footer/Footer";
import Navbar from "../../components/navbar/Navbar";


// Full ambulance data
const ambulanceData = [
  {
    name: "SK Ambulance Services",
    phone: "+91 7330-108-108",
    address: "Hyderabad, Telangana",
  },
  {
    name: "Neeraj Ambulance Services",
    phone: "+91 96761 24108",
    address: "Errum Manzil, Punjagutta, Hyderabad, Telangana 500082",
    
  },
  {
    name: "Pulse Ambulance Services",
    phone: "+91 78421 58888",
    address: "Kukatpally Y Junction, KPHB Balanagar, Hyderabad",
    
  },
  {
    name: "Sri Milky Ambulance",
    phone: "+91 91103 03243",
    address: "Hyderabad, Telangana",
    
  },
  {
    name: "Bhavya Ambulance Services",
    phone: "+91 99852 89827",
    address: "House No 92, Telecom Nagar, Gachibowli, Beside Himagiri Hospital, Hyderabad",
    
  },
  {
    name: "StanPlus",
    phone: "+91 40 4189 1299",
    address: "26A, Film Nagar Site -II, Road No. 12, Jubilee Hills, Hyderabad",
    
  },
  {
    name: "Venkataramana Ambulance",
    phone: "+91 40 49640137",
    address: "Plot No 82, Door No 3-9-513/1, Mansoorabad, LB Nagar, Hyderabad",
    
  },
  {
    name: "Sri Sai Ambulance Service",
    phone: "+91 95 42 42 42 42",
    address: "1-3-183/39/3, Sri Sai Residency, Gandhi Nagar, Hyderabad, Telangana-500080",
    
  },
  {
    name: "Om Sai Ambulance Services",
    phone: "+91 40 49645825",
    address: "Near To Yashoda Hospital, Somajiguda, Hyderabad",
    
  },
  {
    name: "Bhanu Ambulance Services",
    phone: "+91 40 46246165",
    address: "Near Mytri Hospital, Chandra Nagar, Hyderabad",
    
  },
  {
    name: "Sanjana Ambulance Services",
    phone: "+91 40 49645929",
    address: "Flat No 202/A, Opp Andhra Bank ATM, Abids, Hyderabad",
    
  },
  {
    name: "VRK Ambulance Service",
    phone: "+91 40 46248554",
    address: "Miyapur X Road, Miyapur, Hyderabad",
    
  },
  {
    name: "Sri Meena Ambulance",
    phone: "+91 40 67118822",
    address: "Panjagutta, Hyderabad",
    
  },
 

  {
    name: "Apollo Hospital",
    phone: "+91 40 23160041",
    address: "Opposite SAI Baba Temple, Bhagyanagar Colony, Kukatpally, Hyderabad",
    
  },
  {
    name: "New Life Hospital",
    phone: "+91 40 24562902",
    address: "Door No 16-6-104 To 109, Near Kamal Cinema Hall, Chaderghat, Hyderabad",
    
  },
];

// Ambulance Card Component
const AmbulanceCard = ({ ambulance }) => {
  return (
    <div style={styles.card}>
     
      <h3 style={styles.name}>{ambulance.name}</h3>
      <p style={styles.phone}>Phone: {ambulance.phone}</p>
      <p style={styles.address}>Address: {ambulance.address}</p>
    </div>
  );
};

// Ambulance List Component
const AmbulanceList = () => {
  return (
    <>
    <Navbar/>
    <div style={styles.container}>
      {ambulanceData.map((ambulance, index) => (
        <AmbulanceCard key={index} ambulance={ambulance} />
      ))}
    </div>
   
    <Footer/>
    </>
  );
};

// Styling
const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    borderRadius: "8px",
    padding: "20px",
    width: "250px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    transition: "transform 0.3s ease",
  },
  logo: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
    marginBottom: "15px",
  },
  name: {
    fontSize: "18px",
    fontWeight: "bold",
    margin: "10px 0",
  },
  phone: {
    fontSize: "14px",
    margin: "5px 0",
  },
  address: {
    fontSize: "14px",
    margin: "5px 0",
  },
};

export default AmbulanceList;
