import React from 'react'
import image from './Images/arrow.webp';
import image2 from './Images/work image.webp';

function WorkSection() {
  return (
    <div className='Work-section'>
        <div className="container">
            <div className="row">
                <h1 className='heading'>WORK WITH US</h1>
                <div className='col-lg-7'>
                <h4 className='fw-bold'>WORK WITH US
                    <div className='underline'> </div>
                </h4>
                <p className='mt-5'>Are you passionate about making a difference in people's lives? Join our team at Robillard's! We are a growing company that values innovation, collaboration, and hard work. Whether you're an experienced professional or just starting out, we offer exciting opportunities to help you grow and develop your skills. Contact us now to see the available positions!</p>
                <h2 className='my-4'> We'r currently looking for a</h2>
                <div>
                    <div className='d-flex align-items-center img-fluid'>
                        <img src={image} alt='Not Available' className="icon-img"/>
                        <p className = 'ms-3'>Custodial Engineer</p>
                    </div>
                    <div className='d-flex align-items-center img-fluid'>
                        <img src={image} alt='Not Available' className="icon-img" />
                        <p className = 'ms-3'>Maintenance Technician</p>

                    </div>
                    <div className='d-flex align-items-center img-fluid'>
                        <img src={image} alt='Not Available' className="icon-img" />
                        <p className = 'ms-3'>Self-Contractor Custodial Engineer</p>

                    </div> 
                    

                </div>
                <div className='mt-5  text-center'>
                    <a href='cleaner' className= ' anchor text-white w-100 d-block'>LOGIN AS CLEANER</a>

                </div>
                <div className='col-lg-5'>
                    <img src= {image2} alt="Not Available" className='img-fluid work-image' />
                </div>

            </div>
        </div>

    </div>
    </div>
  )
}

export default WorkSection