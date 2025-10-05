import React, { useState } from 'react'
import axios from 'axios'
import carback from'../Assets/carback.jpg'
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { useNavigate} from 'react-router-dom';



const Signuppage = () => {

  const [marker, setMarker] = useState({Username:"", Email:"",Password:""});
  const navigate = useNavigate();
  const [error, setError] = useState()
  const handletochange = (e) => {
      setMarker({...marker, [e.target.name]: e.target.value})
  } 

  const handletosubmit = async (e) => {
      e.preventDefault()
      try{
         const result = await axios.post("http://localhost:3001/user/create", marker)
         console.log(result)
         alert("Signup Successfully")
        setTimeout(() => {
  navigate("/Login");
}, 100);
      }
      catch(err){
           console.log(err)
            setError("Signup Failed")
      }

  }
  return (
    <div>
   <div style={{backgroundImage:`url(${carback})`,
     height:"700px",
     backgroundSize:"cover",
     backgroundPosition:"center",
     backgroundRepeat:"no-repeat"
   }} >   
   
   <form onSubmit={handletosubmit} >
   
   <div className='yeslog' >
   <div className='logone1' >
   
    <h1 style={{color:"white",textAlign:"center"}} >Sign up</h1>
   
    {/* <hr style={{border:"2px solid rgba(255,255,255,0.5)"}} ></hr> */}
   
   <div className='inputbox' ><span className='icon' ><FaUser /></span>
   
   <input type='text' name='Username' value={marker.Username} onChange={handletochange}required  className='userone' ></input><label className='mailpass'>Username</label></div><br></br>

    <div className='inputbox' ><span className='icon' ><MdEmail /></span>
   
   <input type='email' name='Email' value={marker.Email} onChange={handletochange}required  className='userone' ></input><label className='mailpass'>E-mail</label></div><br></br>
   <div className='inputbox' ><span className='icon' ><FaLock /></span>
   
   <input type='password' name='Password' value={marker.Password} onChange={handletochange}required className='userone' ></input><label className='mailpass' >Password</label></div><br></br>


<input type='submit' value="Signup" className='submitone1' required />


<br></br><br></br>
   
   <label className='accountone1' > Have an account ?</label>

   <a className='signone1' href='/Login'>Login</a>
   
   </div>
   </div>
   </form>
    </div>
   
   
    </div>
  ) 
}

export default Signuppage
