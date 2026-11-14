import { Routes, Route, BrowserRouter } from 'react-router';
import './App.css'
import Home from './page/Home';
import Service from './page/Service';
import Food from './page/Food';
import Nursing from './page/Nursing';
import Logout from './page/Logout';
import Login from './page/Login';
import Register from './page/Register';
import Auth from './page/Auth';
import AuthLayout from './layout/AuthLayout';
import ServiceLayout from './layout/ServiceLayout';
import NotFound from './page/NotFound';
import User from './page/User';
import UserLayout from './layout/UserLayout';
import ServiceDetail from './page/ServiceDetail';
import UserDetail from './page/UserDetail';

function App() {

  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="service">
                <Route element={<ServiceLayout/>}>
                    <Route index element={<Service/>}/>
                    <Route path="food" element={<Food />} />
                    <Route path="nursing" element={<Nursing />} />
                    <Route path=":serviceId/:productId" element={<ServiceDetail/>}/>
                </Route>
            </Route>
            <Route path="auth" element={<AuthLayout/>}>
                <Route index element={<Auth/>} />
                <Route path="login" element={<Login/>}/>
                <Route path="logout" element={<Logout/>}/>
                <Route path="register" element={<Register/>}/>
            </Route>
            <Route path="user" element={<UserLayout/>}>
                <Route index element={<User/>}/>
                <Route path="userDetail/:userId" element={<UserDetail/>}/>

            </Route>
            <Route path="/*" element={<NotFound/>}/>
        </Routes>
    </BrowserRouter>
  );
}

export default App
