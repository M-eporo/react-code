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
                </Route>
            </Route>
            <Route path="auth" element={<AuthLayout/>}>
                <Route index element={<Auth/>} />
                <Route path="login" element={<Login/>}/>
                <Route path="logout" element={<Logout/>}/>
                <Route path="register" element={<Register/>}/>
            </Route>
            <Route path="/*" element={<NotFound/>}/>
        </Routes>
    </BrowserRouter>
  );
}

export default App
