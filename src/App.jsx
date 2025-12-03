import { Route, Routes } from 'react-router-dom'
import './App.css'
import Loading from './user-pages/Loading'
import HomePage from './user-pages/HomePage'
import Menu from './user-pages/Menu'
import DishDetail from './user-pages/DishDetail'
import Checkout from './user-pages/Checkout'
import OrderTracking from './user-pages/OrderTracking'
import Login from './user-pages/Login'
import Contact from './user-pages/Contact'
import Reservation from './user-pages/Reservation'
import OrderAd from './admin/OrderAd'
import Staff from './admin/Staff'
import MenuAd from './admin/MenuAd'
import ReservationAd from './admin/ReservationAd'
import AddDish from './admin/AddDish'
import AddStaff from './admin/AddStaff'
import AddReserve from './admin/AddReserve'


function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<Loading />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/dish/:id" element={<DishDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/table" element={<Reservation />} />

        <Route path="/order" element={<OrderAd />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/admin" element={<MenuAd />} />
        <Route path="/reserve" element={<ReservationAd />} />
        <Route path="/add-dish" element={<AddDish />} />
        <Route path="/add-staff" element={<AddStaff />} />
        <Route path="/add-reserve" element={<AddReserve />} />
      </Routes>
    </>
  );
}

export default App
