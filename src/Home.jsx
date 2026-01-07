import React from 'react'
import logo from './Images/Logo.webp';

function Home() {
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg navbar-light">
          <div className="container">
            <a className="navbar-brand" href="image">
              <img src={logo} alt='Logo' className='img-fluid w-75'></img>
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex gap-3 fw-semi-bold" >
                <li className="nav-item ms-2">
                  <a className="nav-link" aria-current="page" href="home">Home</a>
                </li>
                <li className="nav-item ms-2">
                  <a className="nav-link" href="Services">Services</a>
                </li>
                <li className="nav-item ms-2">
                  <a className="nav-link" href="About Us">About Us</a>
                </li>
                <li className="nav-item ms-2">
                  <a className="nav-link" href="Work">Work With Us</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="Contact Us">Contact Us</a>
                </li>
              </ul>
              <button className='button text-white'>Web Application</button>
            </div>
          </div>
        </nav>
      </header>

    </>
  );


}


export default Home;