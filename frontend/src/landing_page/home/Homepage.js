import React from 'react'
import Hero from './Hero';
import Highlights from './Highlights';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';

function HomePage() {
    return (
        <>
        
        <Hero/>
        <Highlights/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
      
        </>
    );
}

export default HomePage;