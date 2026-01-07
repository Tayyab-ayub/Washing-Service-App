
import './App.css';
import Home from './Home';
import Herosection from './Hero-section';
import Services from './Services';
import AboutUs from './AboutUs';
import WorkSection from './WorkSection';
import Features from './Features';
import Contactus from './Contactus';
import Footer from './Footer';


function App() {
  return (
    <div>
      <Home />
      <Herosection
        h1="CLEANING SERVICES"
        h2="YOU CAN TRUST"
        p="Are you tired of wasting time and energy on cleaning your home or office? At Robillards, we offer cleaning services you can trust. Our platform makes it easy for you to hire trusted professionals who are trained to handle all your cleaning needs. Whether you need a one-time deep clean or ongoing weekly maintenance, we have got you covered."
      />
      <Services
        h1="SERVICES"
        h2="SERVICES WE OFFER"
        p="We understand that every space is unique, and thats why we tailor our cleaning services to meet your specific needs. Our services include general cleaning, deep cleaning, move-in/out cleaning, post-construction cleaning, and more. Our experienced and skilled professionals use state-of-the-art equipment and eco-friendly cleaning products to ensure that your space is clean and safe."
      />
      <AboutUs
        h1="ABOUT US"
        h4="DID YOU KNOW ABOUT US"
        p="Robillard's is more than just a cleaning service provider. Our web app is designed to make your life easier by connecting you with the best janitorial and cleaning service providers in your area. Our user-friendly platform allows you to book appointments, track your service history, and manage your payments with ease">

      </AboutUs>


      <WorkSection />

      <Features
        h1="FEATURES"
        h4="FEATURES WHICH ENHANCE YOUR EXPERIENCE"
      />

      <Contactus
        h6='STAY IN CONNECT'
        h3='CONTACT US'
      />


      <Footer
      p = "The Robillard’s is a platform to make your modern lives more easier with the clue to find hassle services very easily we help customers to hire trusted professional for all their service needs."
      />

    </div>

  );
}

export default App
