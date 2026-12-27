import React from 'react'

function Team() {
    return ( 
<div className="container">
      <div className="row ">
        <h1 className="text-center fs-1 mt-5">Project creator</h1>
      </div>
      <div className="row p-5 text-muted" >
        <div className="col-6 p-5 text-center">
         <div className="creator-initials mx-auto" aria-hidden="true">MN</div>
         <h4 className='mt-4'>Mohammed Nadeem R</h4>
         <h5>Student project builder</h5>
        </div>
        <div className="col-6 p-5 ">
          <p>
            TradeTrellis was built by Mohammed Nadeem R as a full-stack
            learning project focused on authentication, simulated order flows,
            and account-specific portfolio tracking.
          </p>
          <p>
            The project brings together a public-facing React experience, a
            separate portfolio dashboard, and an Express and MongoDB API.
          </p>
          <p>
            Its emphasis is on connecting the details end to end: a simulated
            buy or sell should persist and show up in the correct account.
          </p>
        </div>
      </div>
    </div>
     );
}

export default Team;