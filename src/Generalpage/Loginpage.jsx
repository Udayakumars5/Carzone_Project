import React, { useState } from 'react'
import carback from'../Assets/carback.jpg'
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa6";
// import { useNavigate } from 'react-router-dom';
// import axios  from 'axios';

const Loginpage = () => { 

  // const [email, setemail] = useState("");
  // const [password, setpassword] = useState("");
  // const navigate = useNavigate();
  // const [error, seterror] = useState("");

  // const handletologin = async(e) => {
  //     e.preventDefault();

    
  // }


  return (
    <div>
  <div style={{backgroundImage:`url(${carback})`,
  height:"700px",
  backgroundSize:"cover",
  backgroundPosition:"center",
  backgroundRepeat:"no-repeat"
}} >  

 
<div className='yeslog' >
<div className='logone' >

 <h1 style={{color:"white",textAlign:"center"}} >Log in</h1>
 

 <div className='inputbox' ><span className='icon' ><MdEmail /></span>

<input type='email' name='email' required  className='userone' ></input><label className='mailpass'>E-mail</label></div><br></br>
<div className='inputbox' ><span className='icon' ><FaLock /></span>

<input type='password' name='password' required className='userone' ></input><label className='mailpass' >Password</label></div><br></br>
<input type='submit' value="Login" className='submitone' ></input><br></br><br></br><br></br>

<label className='accountone' >Don't have an account ?</label>
<a className='signone' href='/Signup' >Signup</a>

</div>
</div>
 </div>


    </div>
  )
}

export default Loginpage
