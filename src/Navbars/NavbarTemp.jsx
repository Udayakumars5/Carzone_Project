import React from 'react'
import carlogo from '../Assets/carlogo.jpeg'
import { BsFillPersonFill } from "react-icons/bs";

const NavbarTemp = () => {
  return (
    <div>
      
      <div className='head' >
          <p style={{color:"white",fontSize:"23px",fontFamily:"serif"}}><inline><img className='logo' src={carlogo} alt="my fault"/></inline><br></br>CarZone's</p>
      </div>
      <div className='navlink'>
       
      <nav>
          <ul className='nav' >
            <li><a style={{textDecorationLine:"none",color:"white",fontSize:"20px"}} href='/Home' >Home</a></li>
            <li><a style={{textDecorationLine:"none",color:"white",fontSize:"20px"}} href='/Cars' >Cars</a></li>
            <li><a style={{textDecorationLine:"none",color:"white",fontSize:"20px"}} href='/Contact' >Contact</a></li>
          </ul>
      </nav>
      <div className='loglink' >
      <button className='logbutton' ><a style={{margin:"05px",fontSize:"17px",textDecorationLine:"none",color:"black"}} href='/Login' ><BsFillPersonFill /><span style={{paddingLeft:"4px"}} >Login</span></a></button>
      </div>
      </div>
      
    </div>
  )  
}

export default NavbarTemp
