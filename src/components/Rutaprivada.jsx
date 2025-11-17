import { getAuth } from "firebase/auth"
import app from "../firebase";
import { Navigate } from "react-router-dom";


function Rutaprivada({children}) {
const auth = getAuth(app);
const user = auth.currentUser;
if  (!user) {
return <Navigate to="/iniciar-sesion" />;
}
return children;

}

export default Rutaprivada;