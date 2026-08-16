import React from 'react'

export const RightSection = ({ imageURLR,
  productNameR,
  productDescriptionR,
  learnMoreR,
  googlePlayR,
  appStoreR,}) => {
  return (
     <div className="container mt-5">
    <div className="row">
      

      <div className="col-6 p-5 mt-5">
        <h1>{productNameR}</h1>
        <p>{productDescriptionR}</p>
        <div>
          <a href={learnMoreR} style={{textDecoration:"none"}}>Learn more <i class="fa-solid fa-arrow-right-long" ></i></a>
          
        </div>

       
      </div>
      <div className="col-6">
        <img src={imageURLR} />
      </div>
    </div>
  </div>
  )
}
