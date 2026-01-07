import React from 'react';
import image from './Images/icon.webp';
import image1 from './Images/playstore.png';
import image2 from './Images/apple store.png';
import image3 from './Images/hero-section image.webp'




function Herosection( {h1, h2, p}) {
  return (
    <>
    <div className='hero-section py-2'>
        <img src={image} alt="Logo"  className='img-fluid'/>
    </div>
    <div className='main-box container'>
        <div className='row'>
            

            
            <div className='col-lg-7 col-md-6'>
              
                       <h1 className=' fw-bold custom-orange'> {h1}</h1>
                       <h2 className='fw-bold'>{h2}
                       <div className='underline'></div>
                       </h2>
                       <p className='mt-5 fw-semi-bold'>{p}</p>
                       <a href='PlayStore'><img src={image1} alt='icon' className='img-fluid store-icons'></img></a>
                       <a href='AppleStore'><img src={image2} alt='icon' className='img-fluid store-icons mb-0'></img></a>

               
            </div>
           
        
            <div className='col-lg-5 col-md-6'>
                <img src = {image3} alt='WebImage' style={{maxWidth: '383px'}}/>

            </div>

        </div>

    </div>
    </>
    
  )
}

export default Herosection;
