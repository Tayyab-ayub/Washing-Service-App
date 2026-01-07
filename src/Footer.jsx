import React from 'react'
import pic from './Images/Logo.webp';
import { contacts } from './Constants';
function Footer({p}) {
  return (
   <footer>
    <div className='container-fluid'>
        <div className='conainer'>
        <div className='row'>
            <div className='col-lg-4'>
                <img src= {pic} alt= 'Not Available'className='img-fluid ms-5' />
                <p className='mt-5 ps-5'>{p}</p>
             </div>
        <div className='col-lg-2 col-md-6 col-6'>
            <h5 className='mt-5 mb-5 fw-bold'>Useful Link</h5>
            <ul>
                <li>Home</li>
                <li>Services</li>
                <li>About Us</li>
                <li>Work With Us</li>
                <li>Contact Us</li>



            </ul>
        </div>
        <div className='col-lg-3 col-md-3 col-6'>
            <h5 className='mt-5 mb-5 fw-bold'>Our Services</h5>
            <ul>
                <li>Cleaning</li>
                <li>Wasshing</li>
                <li>Floor Cleaning</li>
                <li>Room Cleaning</li>
                <li>Garden Cleaning</li>
                <li>Furniture Cleaning</li>




            </ul>
        </div>
        <div className='col-lg-3'>
            <h5 className='mt-5 mb-5 ms-2 fw-bold'>Contact Us</h5>
            <ul>
                {contacts.map((items,index) => (
                                    <div className='d-flex align-items-center gap-2 mb-3' key={index}>
                                        <p className='text-dark mb-0'>{items.paragraph}</p>
                
                                    </div>
                                    ))}




            </ul>

        </div>
        </div>
             <div className='copy-name'>
            <p className='mb-0 text-white fw-bold'>Copyright © 2023 Robillard's</p>

        </div>
        </div>  
        
      


    </div>
   </footer>
  )
}

export default Footer;