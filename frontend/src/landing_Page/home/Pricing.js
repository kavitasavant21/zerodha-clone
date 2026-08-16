import React from 'react'

export const Pricing = () => {
  return (
   <div className='container '>
    <div className='row'>
      <div className='col-4'>
       <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
       <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
      <a href='' style={{textDecoration:"none"}}>See pricing<i class="fa-solid fa-arrow-right-long" ></i></a>
         
  
      </div>
       <div className='col-2'></div>
        <div className='col-6'>
          <div className='row text-center'>
            <div className='col p-3 border'>
              <h1 className='mb-3'><i class="fa-solid fa-indian-rupee-sign fa-2xs"></i>0</h1>
              <p>Free equity delivery and <br/>direct mutual Funds</p>
            </div>

            <div className='col p-3 border mb-8'>
              <h1 className='mb-3'><i class="fa-solid fa-indian-rupee-sign fa-2xs"></i>20</h1>
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
    </div>
   </div>
  )
}
