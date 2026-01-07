import React from 'react'
import image from './Images/contact-bg-icons-3.webp'
import image2 from './Images/contact-bg-icons.webp'
import { contacts } from './Constants'

function Contactus({h6,h3}) {
 
  return (
    <>
   
    <div className='Contact-heading'>
        <img src= {image} alt ='Not Available'className='img-fluid halfcircle'></img>
        <div className="container">
            <div className="row">
                <div className="col lg-12">
                    <h1 className='fw-bold heading contact mt-5 ms-5'>CONTACT US</h1>

                </div>
            </div>
        </div>
    </div>
    <div className="contact-section">
        <img src = {image2} alt='Not Available' className='image-fluid back-circle'></img>
        <div className='contact-container' >
            <div className='container' >
          
                    <div className="row" >
                    <div className='col-lg-4 color d-flex flex-column justify-content-center'>
                    <h2 className='text-white text-uppercase fw-bold mb-5'>CONTACT US</h2>
                   
                    <div className='underline-text'> </div>
                    {contacts.map((items,index) => (
                    <div className='d-flex' key={index}>
                        <img src={items.icon} alt='Not Available' className='img-fluid home-icons'/>
                        <p className='text-white'>{items.paragraph}</p>

                    </div>
                    ))}
                    
                
                   </div>
                   <div className='col-lg-8 color-white text-center'>
                        <h6 className='heading'>{h6}</h6>
                        <h3>{h3}</h3>

                        <form>
                        <div className="mb-3">
                            <input type="name" className="form-control" id="exampleInputname1" placeholder='NAME' />
                        </div>
                        <div className="mb-3">
                            <input type="password" className="form-control" id="exampleInputPassword1" placeholder='PHONENUMBER'/>
                        </div>
                        <div className="mb-3">
                            <input type="Email" className="form-control" id="exampleInputemail1" placeholder='EMAIL'/>
                        </div>
                        <div className="mb-3">
                            <textarea type="Email" className="form-control" id="examplemessage1" placeholder='MESSAGE'/>
                        </div>
                       
                        <div className="mb-3">
                            <input type="Email" className="form-control bg-dark fw-bold form text-center"  id="examplemessage2" placeholder='SUBMIT'/>
                        </div>
                        </form>

                    </div>
                     </div>

              
          
   
        </div>
                

           
                 
       
        
            

        </div>
    </div>
        
        


  
   
    </>
  );
 
}

export default Contactus