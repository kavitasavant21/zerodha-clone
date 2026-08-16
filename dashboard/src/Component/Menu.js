import React, { useState } from "react";

import { Link } from "react-router-dom";

const Menu = () => {
  const[selectedmenu,setSelectedMenu]=useState(0);
  const[Isprofiledropdownopen,setIsprofiledropdownopen]=useState(false);
  const handleMenuClick=(index)=>{
    setSelectedMenu(index);
  }
  const handleProfileClick=(index)=>{
    setIsprofiledropdownopen(!Isprofiledropdownopen);
  }
const menuClass="menu";
const activeMenuclass="menu selected";

 

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li><Link style={{textDecoration:"none"}} to="/" onClick={()=>handleMenuClick(0)}><p className={selectedmenu===0?activeMenuclass:menuClass}> Dashboard</p></Link></li>
          <li> <Link style={{textDecoration:"none"}} to="/Orders" onClick={()=>handleMenuClick(1)}><p className={selectedmenu===1?activeMenuclass:menuClass}> Orders</p></Link> </li>
          <li><Link style={{textDecoration:"none"}} to="/Holdings" onClick={()=>handleMenuClick(2)}><p className={selectedmenu===2?activeMenuclass:menuClass}> Holdings</p></Link></li>
          <li><Link style={{textDecoration:"none"}} to="/Positions" onClick={()=>handleMenuClick(3)}><p className={selectedmenu===3?activeMenuclass:menuClass}> Positions</p></Link></li>
          <li><Link style={{textDecoration:"none"}} to="/Funds" onClick={()=>handleMenuClick(4)}><p className={selectedmenu===4?activeMenuclass:menuClass}> Funds</p></Link></li>
          <li><Link style={{textDecoration:"none"}} to="/Apps" onClick={()=>handleMenuClick(5)}><p className={selectedmenu===5?activeMenuclass:menuClass}> Apps</p></Link></li>
        </ul>
        <hr />
        <div className="profile " onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;