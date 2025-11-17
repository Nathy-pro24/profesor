import './comunidad.css';


function Comunidad() {
    return(

     <div>
      <h1>Bienvenide a mi Comunidad</h1>
      <h2>Hola Purincito</h2>
       <p>Tu correo es : purincito@gmail.com</p>

        <hr />
         <h2>Formulario para actualizar tus datos</h2>
        <input type="text" placeholder="actualizar tu correo" />
        <input type="text" placeholder="actualizar tu foto" />
        <button>Actualizar perfil</button>
        <hr />
        <p>Esta pagina solo entras cuando estes logueado</p>
     </div>

    ) 
}

export default Comunidad;