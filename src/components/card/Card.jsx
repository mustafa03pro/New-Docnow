import React from 'react'
import Image from './Gemini_Generated_Image_abn1wmabn1wmabn1.jpeg'
import { useNavigate } from 'react-router-dom';
import './Card.css'

const Card = () => {
  const navigate = useNavigate();
  return (
    <div className='container-card'>
      <img className='appoint' src={Image} height='600px' width='100%' alt="" />
      <h1 className="d">DocNow</h1>
      <p className="f">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p><p className='g'> Optio quam voluptate quisquam totam. Veritatis, distinctio </p><p className='h'> tempora ipsam amet recusandae suscipit quibusdam pariatur dolorum .</p>
      <button className='modern-button ' onClick={() => navigate('/Doctors')}>Book Appointment</button>
    </div>
  )
}

export default Card
