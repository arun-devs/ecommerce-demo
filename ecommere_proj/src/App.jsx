import { HomePage } from './Pages/HomePage'
import {Route, Routes} from 'react-router'
import './App.css'
import './Pages/HomePage.css';
import { CheckoutPage } from './Pages/CheckoutPage';
import { OrderPage } from './Pages/OrderPage';

function App() {
 

  return (
    <>
    <Routes>
    <Route path='/' element={<HomePage/>}></Route>
    <Route path='checkout' element={<CheckoutPage/>}></Route>
    <Route path='orders' element={<OrderPage/>}></Route>
    </Routes>
  
    
    </>
  )
}

export default App
