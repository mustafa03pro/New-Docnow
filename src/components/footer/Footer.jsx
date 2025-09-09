import React from 'react'
import doc from './Gemini_Generated_Image_clq6vrclq6vrclq6.jpeg'
import './Footer.css'
import nsack from './IMG_4643 2.png'

const Footer = () => {
  return (
    <>
    <div className='footer'>
        <div className="logo"><img src={doc} height="300px" alt="" /></div>
        <div className="team">
            <h1 className='head'>Developed By:</h1>
            <h3 className="names">Mohammed Abdul Raoof</h3>
        <h3 className="names">Mohd Mustafa Ahmed </h3>
        <h3 className="names">Abdullah Fareed Siddiquie</h3></div>
        <div className="roll"><h1 className='head'>Roll Numbers:</h1>
        <h3 className="r">161021733306</h3>
        <h3 className="r">161021733303</h3>
        <h3 className="r">161021733019</h3></div>
        <div className="nawab">
            <img  className='ns' src={nsack} alt="" />
        </div>
    </div>
    </>
  )
}

export default Footer