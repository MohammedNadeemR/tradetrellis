import React from 'react'
import { Link } from 'react-router-dom';

function OpenAccount() {
    return ( 
        <div className="container p-5 mb-5">
    <div className="row text-center">
        <h1 className="mt-5">Ready to grow your practice portfolio?</h1>
        <p>
          Create a TradeTrellis account and explore a complete simulated trade
          workflow.
        </p>
        <Link
          to="/signup"
          className="p-3 btn btn-primary fs-5 mb-5"
          style={{ width: "25%", margin: "0 auto" }}
        >
          Start practicing
        </Link>
    </div>
</div>
     );
    }
export default OpenAccount;