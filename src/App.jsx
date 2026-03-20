import {BrowserRouter as Router, Link,Routes, Route} from "react-router-dom";
// import './App.css'
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { useState } from "react";
import Order from "./pages/Order";
import FilterData from "./pages/FilterData";
import About from "./pages/About";
import Contact from "./pages/Contact";


function App() {
  const[order, setOrder] = useState(null)
 
  return (
    <>
      

     <Router>
     <Navbar />
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/shop" element={<Shop/>}/>
         <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout setOrder={setOrder} />}/>
        <Route path="/order-confirmation" element={<Order order={order} />}/>
        <Route path="/filter-data" element={<FilterData />}/>

        
      </Routes>
      <Footer/>

     </Router>

    
      
     
    </>
  )
}


export default App

// import React from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchTodos } from './redux/slice/todo';


// const App = () => {
//   const dispatch = useDispatch();
//   const state = useSelector((state)=>state);

//   if(state.todo.isLoading){
//     return<h1>Loading....</h1>;
//   }


//   return (
//     <div>
//       <button onClick={(e)=>dispatch(fetchTodos())}>FetchTodos</button>
//       {
//         state.todo.data && state.todo.data.map((en)=><li>{en.title}</li>)
//       }
//     </div>
//   )
// }

// export default App





