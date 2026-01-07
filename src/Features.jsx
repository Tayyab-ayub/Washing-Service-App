import React from 'react'
import image from './Images/Feature-image.webp'
import image2 from './Images/small circle.webp'
import { cards } from './Constants'

function Features({ h1, h4 }) {

    return (
        <div className='Feature-selection mt-5'>
            <img src={image} alt='Not Available' className='img-fluid   selection-img'></img>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 d-flex flex-column align-items-center">
                        <h1 className='text-center'>{h1}</h1>
                        <h6 className='fw-bold text-center'>{h4}
                        </h6>
                    </div>
                </div>
                <div className="row feature-row my-4 justify-content-between">
                    <img src={image2} alt='Small Circle' className='img-fluid small-circle'></img>
                    <div className='col-lg-1 mt-5'></div>
                    {cards.map((items, index) => (
                        <div className='col-lg-2 col-md-6 mt-5' key={index}>
                            <div className='feature-card'>
                                <div className='circle'></div>
                                <>
                                <div className='content'> 
                                    <h5> {items.heading}</h5>
                                    <p className='mb-0'>{items.paragraph}</p>
                                    <img src={items.url} alt='Not Available'className='img-fluid feature-img' />


                                    </div>
                                </>
                            </div>



                        </div>
                    ))}
                </div>
            </div>
        </div>


    )


}

export default Features