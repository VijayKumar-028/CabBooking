import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserHome from './pages/UserHome';
import Cabs from './pages/Cabs';
import BookCab from './pages/BookCab';
import MyBookings from './pages/MyBookings';
import AdminLogin from './pages/AdminLogin';
import AdminHome from './pages/AdminHome';
import Users from './pages/Users';
import Bookings from './pages/Bookings';
import Cars from './pages/Cars';
import AddCar from './pages/AddCar';
import EditCar from './pages/EditCar';
import PageNotFound from './pages/PageNotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container py-4">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* User routes — protected in a later phase */}
          <Route element={<ProtectedRoute />}>
            <Route path="/user/home" element={<UserHome />} />
            <Route path="/cabs" element={<Cabs />} />
            <Route path="/book-cab" element={<BookCab />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Route>

          {/* Admin routes — protected in a later phase */}
          <Route element={<AdminRoute />}>
            <Route path="/admin/home" element={<AdminHome />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/bookings" element={<Bookings />} />
            <Route path="/admin/cars" element={<Cars />} />
            <Route path="/admin/cars/add" element={<AddCar />} />
            <Route path="/admin/cars/edit/:id" element={<EditCar />} />
          </Route>

          {/* Catch-all route */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
