import logo from './logo.svg';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import'../node_modules/bootstrap/dist/js/bootstrap.min.js'
import './App.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom'

import AddProduct from './Components/AddProduct.jsx';
import Show from './Components/Show.jsx';
import Navbar from './Components/Navbar.jsx';
import Update from './Components/Update.jsx';

function App() {
  
  return (
    <div className="App">

      <BrowserRouter>
      <Navbar/>
      <Routes>

          <Route  path='show/' element={<Show/>}></Route>
          <Route path='add/' element={<AddProduct/>}></Route>
          <Route path='/update/prod/:pid' element={<Update/>}></Route>
      </Routes>
      </BrowserRouter>
      
      
   
      
      
    </div>
  );
}

export default App;
