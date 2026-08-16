import React from 'react'

export const Awards = () => {
  return (
   <div className='container mt-5 p-5'>
    <div className='row'>
      <div className='col-6 p-5'>
        <img src='media/Image/largestBroker.svg'/>
      </div>
        <div className='col-6 p-5 mt-5'>
          <h1>Largest Stock Broker in India</h1>
          <p className='mb-5'>2+ million Zerodha Clients Contribute to Over 15% of all reatail Order Volumns In India daily by Trading and Investing in :</p>
          <div className='row'>
            <div className='col-6'>
            <ul>
               <li><p>Futures and Options</p></li>
               <li><p>Commodity derivatives</p></li>
               <li><p>Currency derivatives</p></li>
            </ul>
            </div>
              <div className='col-6'>
          <ul>
               <li><p>Stocks & IPOs</p></li>
               <li><p>Direct mutual Funds</p></li>
               <li><p>Bonds and Govt. Securities</p></li>
          </ul>
              </div>
          </div>
          <img src='media\Image\pressLogos.png' style={{width:"80%"}}/>
         
        </div>
    </div>
   </div>
  )
}
