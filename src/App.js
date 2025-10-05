import logo from './logo.svg';
import './App.css'; 
import CarZone from './Component/CarZone';
import React, { BrowserRouter, Route, Routes } from 'react-router-dom';
import Homepage from './Navbars/Homepage';
import Carpage from './Navbars/Carpage';
import Contactpage from './Navbars/Contactpage';
import Navbars from './Navbars/NavbarTemp'
import Loginpage from './Generalpage/Loginpage';
import Signuppage from './Generalpage/Signuppage';



 
function App() {
  return (
    <div >
      <BrowserRouter>
      <Navbars/>
      <Routes>
     <Route path='/' element={<CarZone/>}></Route>
     <Route path='/Home' element={<Homepage/>}></Route>
     <Route path='/Cars' element={<Carpage/>}></Route> 
     <Route path='/Contact' element={<Contactpage/>}></Route> 
     <Route path='/Login' element={<Loginpage/>}></Route>
     <Route path='/Signup' element={<Signuppage/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
