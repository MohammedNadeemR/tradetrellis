import React from 'react'
import { Link } from 'react-router-dom';

function Hero() {
return (
<div className="container p-5 mb-5">
    <div className="row text-center">
        <div className="home-hero-mark mb-5" aria-hidden="true">
            <i className="fa-solid fa-chart-line"></i>
        </div>
        <h1 className="mt-5">Practice the market. Build your portfolio.</h1>
        <p>
          Explore watchlists, simulated orders, holdings, and positions in one
          hands-on investing sandbox. No real trades are placed.
        </p>
        <Link to="/signup" className='p-3 btn btn-primary fs-5 mb-5' style={{width:"25%",margin:"0 auto"}}>Sign up for free</Link>
    </div>
</div>
);
}

export default Hero;