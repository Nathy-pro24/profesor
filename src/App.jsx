// npm install react-router-dom
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

//importamos firebase
import app from './firebase'
//Autentication
import { getAuth, signOut } from 'firebase/auth';

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/header";
import Hero from "./components/hero";
import Contenido from "./components/contenido";
import Footer from "./components/footer";



// Mis paginas
import Caracteristicas from "./pages/caracteristicas";
import Contacto from "./pages/contacto";
import ListaPeliculas from "./components/peliculas";
import Comunidad from "./components/comunidad";
import Rutaprivada from "./components/Rutaprivada";

import Login from "./components/login";
import Registrarcuenta from "./components/Registrarcuenta";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Hero />
        <Routes>
          <Route path="/" element={<Contenido />} />
          <Route path="/caracteristicas" element={<Caracteristicas />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/peliculas" element={<ListaPeliculas />} />  
          <Route path="/iniciar-sesion" element={<Login/>} />
          <Route path="/registrarse" element={<Registrarcuenta />} />
          <Route path="/comunidad" element={
              <>
               
             <Rutaprivada>
                 <Comunidad/>
             </Rutaprivada>

              </>  
            
           } />


        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;