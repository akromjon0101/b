
import { Route, Routes } from 'react-router-dom'
import './App.css'
import About from './components/About'
import Home from './components/Home'
import Service from './components/Service'

function App() {
  

  return (
   <>



     <Routes>
      <Route path='/' element={
        <div>
       <Home/>
        
         
        </div>
      }/>
      <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Service/>}/>
     </Routes>




     
   </>
 
  )
}

export default App
