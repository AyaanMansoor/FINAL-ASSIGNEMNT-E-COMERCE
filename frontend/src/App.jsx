import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import routes from './routes';
import Navbar from './components/header/Header';
import Home from './pages/Home';
import  toast,{ Toaster } from 'react-hot-toast';
const App = () => {
  return (
   <div>
     <Toaster />  
    
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={<route.Element />} />
        ))}
      </Routes>
      </div>
  );
};

export default App;
