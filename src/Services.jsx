import React from 'react'
import { images } from './Constants'
function Services(  {h1, h2, p}) {
  return (
    <>
          <div className='Services mt-8'>
              <div className='services container py-5'>
                  <div className='row'>
                      <div className='col-lg-7 col-md-6'>
                          <h1 className=' fw-bold heading'> {h1}</h1>
                          <h2 className='fw-bold'>{h2}
                              <div className='underline'></div>
                          </h2>
                          <p className='mt-5 fw-semi-bold'>{p}</p>
                      </div>



                  </div>
                  <div className='row mt-3'>
                    {images.map((items,i) => (
                    <div className='col-lg-2 col-md-4 col-6' key={i}>
                        <img src = {items.url} alt='Cleaning' className='img-fluid'></img>
                        <p className='text-center'>{items.h4}</p>
                    
                    </div>
                    ))}
                    
                  </div>
                  <div className='d-flex justify-content-center mt-4'>
                    <a href='Not Available'className='anchor'>View More</a>

                  </div>
              </div>

          </div>




    </>
  )
}

export default Services