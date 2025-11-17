import React, { useState } from 'react';
import {  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider 
} from "firebase/auth";
import './login.css'; // Importamos los estilos
import { useNavigate } from "react-router-dom";

const provider = new GoogleAuthProvider();

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  // Función para iniciar sesión con email y contraseña
  const iniciarSesion = () => {
    const auth = getAuth();

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Usuario inició sesión:", user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error al iniciar sesión:", error.code, error.message);
      });
  };

  // Función para registrarse con email y contraseña
  const registrarUsuario = () => {
    const auth = getAuth();

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Usuario registrado:", user);
      })
      .catch((error) => {
        console.error("Error al registrarse:", error.code, error.message);
      });
  };

  // Función para iniciar sesión con Google
  const iniciarConGoogle = () => {
    const auth = getAuth();

    signInWithPopup(auth, provider)
      .then((result) => {
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        const user = result.user;
        console.log("Inicio con Google exitoso:", user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error al iniciar con Google:", error);
      });
  };

  // Controla el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    iniciarSesion(); // Llama a iniciar sesión al enviar el formulario
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="facebook-title">facebook</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Correo electrónico o número de teléfono"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Iniciar sesión</button>
        </form>

        <a href="#" className="forgot-link">
          ¿No tienes una cuenta? <span onClick={registrarUsuario} style={{cursor: 'pointer', color: '#1877f2'}}>Regístrate</span>
        </a>

        <div className="divider"></div>

        <button onClick={iniciarConGoogle}>Ingresar con Google</button>
      </div>

      <p className="footer-text">
        <a href="#">Crea una página</a> para una celebridad, marca o negocio.
      </p>
    </div>
  );
}

export default Login;



