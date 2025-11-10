
import './App.css';
import Home from './screens/Home';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Cart from './screens/Cart';        // ✅ import your Cart page
import Navbar from './components/Navbar'; // ✅ show Navbar globally

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { CartProvider } from './components/ContextReducer';
import MyOrder from './screens/MyOrder';

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />   {/* ✅ Navbar visible on all pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/createuser" element={<Signup />} />
          <Route path="/myorder" element={<MyOrder />} />
          <Route path="/mycart" element={<Cart />} />   {/* ✅ Added Cart route */}
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
