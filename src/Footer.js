import React from 'react';
import {Link} from 'react-router-dom';
import image from './shopping-cart_5566360.png';
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaTiktok } from 'react-icons/fa';
const Footer =() => {
    return(
      <footer className='bg-black text-white py-6'>
        <div className='flex items-center justify-center flex-col text-xl'>
         <img src={image} alt="Logo" className='w-32 h-15  rounded py-2' />
         <p>FreshCart</p>
         </div>
        <div className='flex flex-col sm:flex-row md:space-y-6 sm:space-y-0  gap-7 text-lg md:gap-20 ml-20 '>
        <div className='w-full pr-5 md:w-1/3 md:p-10 md:space-y-4 text-justify'>
          <h2 className='text-2xl'>About Us</h2>
          <p>At <span className="font-semibold">FreshCart</span>, we believe shopping should be stress-free, joyful, and rewarding.
            Our platform connects you to the fres hest groceries and quality products while saving your valuable time. 
           </p>
            <p className='flex items-center gap-2 text-xl'><FaMapMarkerAlt className='mb-7'/>Address: 123 Market Road, Bahria Town, Islamabad</p>
            <p className='flex items-center gap-2 text-xl'><FaPhoneAlt/>Mobile:  +92 300 1234567</p>
            <p className='flex items-center gap-2 text-xl'><FaWhatsapp/>WhatsApp:    +92 333 1234567</p>
            <p className='flex items-center gap-2 text-xl'><FaEnvelope/>Email:  support@freshcart.pk</p>
            <div className='flex gap-4 text-2xl'>
               <FaFacebook />  
              <FaInstagram />  
              <FaTwitter />
              <FaTiktok/>
              </div>
        </div>
        <div className='w-full md:w-1/4 md:p-10 md:space-y-6 '>
          <h2 className='text-2xl'>Popular Categories</h2>
          <div className='space-y-3' >
         <p><Link to="/category/Breakfast">Breakfast Essentials</Link></p> 
          <p><Link to="/category/Dairy">Milk & Dairy Products</Link></p>
          <p><Link to="/category/Oil_Ghee">Oil & Ghee Products</Link></p>
          <p><Link to="/category/Sauces">Sauces & Pastes</Link></p>
         <p><Link to="/category/Frozen">Frozen Products</Link></p> 
          <p><Link to="/category/Home_Need">Home Need Essentials</Link></p>
          <p><Link to="/category/Cleaning">Cleaning Essentials</Link></p>
          <p><Link to="/category/Personal_Care">Personal Care Products</Link></p> 
          </div>
        </div>
        <div className='w-full md:w-1/4 md:p-10 md:space-y-6'>
          <h2 className='text-2xl'>Policy</h2>
          <div className='space-y-3'>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Return & Refund</p>
          </div>
        </div>

        <div className='w-full md:w-1/4 md:p-10 md:space-y-6'>
          <h2 className='text-2xl'>Customer Support</h2>
          <div className='space-y-3'>
          <p>Contact Us</p>
          <p>Customer Feedback</p>
          <p>FAQs</p>
          <p>Customer Reviews</p>
          </div>
        </div>
        </div>
        <div className='flex ml-32 sm:ml-0 md:items-center md:justify-center gap-7 mt-10 text-xl'>
         {new Date().getFullYear()} All rights reserved   
      </div> 
       </footer>
    )
}
export default Footer