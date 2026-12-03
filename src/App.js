import React from 'react';
import Contact from './Component/Contact';
import Home from './Component/Home';
import Loginform from './Component/Loginform';
import SignUp from './Component/SignUp';
import Privacy from './Component/Privacy';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Navbar from './Component/navbar';

function App() {
  return (
    <div>
      
    <Router>
     <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Loginform/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/privacy' element={<Privacy/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </Router>
    </div>
    
  );
}

export default App;
