import React from 'react'
import  image  from './Images/icon1.webp';
import  image2  from './Images/icon2.webp';


function AboutUs({h1,h4,p}) {
  return (
    <>
    <div className='about-section mb-5'>
        <img src= {image2} alt="Not Available"  className='img-fluid first-dots'/>
        <img src= {image} alt="Not Available"  className='img-fluid dots'/>
        <div className='container'>
            <div className="row">
                <div className="col-lg-12 d-flex flex-column align-items-center text-center mt-2">
                    <h1>{h1}</h1>
                    <h4 className='fw-bold'>{h4}
                        <div className='underline'>
                        </div>
                    </h4>
                    <p>{p}</p>

                </div>
                <div className='d-flex justify-content-center mt-4'>
                    <a href='Not Available'className='anchor'>View More</a>

                  </div>
            </div>
        </div>
    </div>






  </>
    )
}

export default AboutUs