import React from 'react'

export const Hero = () => {
  return (
    <section className='container-fluid' id='supportHero'>
       <div className="p-2" id='SupportWrapper'>
        <h3>Support Portal</h3>
        <a href=''>Track Tickets</a>
      </div>

      <div className="row p-5 mx-5">
        <div className="col-6 p-5">
              <h1 className='fs-3'>Search For an answer or Before help Topics to create a Ticket</h1>
              <br/>
              <input placeholder='Eg. How do I open my Account,How do i Activate F&O...'/>
              <a href=''>Track Account Opening</a>
               <a href=''>Track Segment Activation</a>
                <a href=''>Indraday Margins</a>
                 <a href=''>Kite User manual</a>
        </div>
        <div className="col-6 p-5">
          <h4 className='fs-3'>Featured</h4>
          <ol>
           <li><a href=''>Current Takeover and Delisting - jaunary 2024</a></li>
           <li> <a href=''>Latest Intraday leverages - MIS & CO </a></li>
          </ol>
             
              
             
              
               

        </div>
       
      </div>
</section>
  )
}
