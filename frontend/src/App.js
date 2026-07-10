import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import SignUp1 from './pages/UserSignUp';
import Completed1 from './pages/completed1';
import SignUp2 from './pages/WorkshopSignUp';
import Completed2 from './pages/completed2';
import './App.css';

function App(){
  return(
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/registro' element={<SignUp1/>}/>
          <Route path='/registro_iniciado' element={<Completed1/>}/>
          <Route path='/registro_talleres' element={<SignUp2/>}/>
          <Route path='/registro_completado' element={<Completed2/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;