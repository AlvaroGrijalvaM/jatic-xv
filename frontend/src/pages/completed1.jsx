import {useNavigate} from 'react-router-dom';
import NavigationBar from './Navbar';
import Footer from './Footer';

function Completed1(){
    const navigate=useNavigate();   //Permite navegar a otras paginas
    return(
        <>
            <NavigationBar></NavigationBar>
            <div class='content'>
                <div class='signup-form'>
                    <h1 class='title2'>Registro de asistente iniciado</h1>
                    <p class='instruction'>
                        Ha iniciado su proceso de registro de forma exitosa. Una vez comprobado su pago, se le enviara 
                        un codigo al correo electronico ingresado, para que lo ingrese en la seccion de continuar registro y
                        pueda seleccionar los talleres a los que se va a registrar.
                    </p>
                    <button class='return-button' onClick={() => navigate(`/`)}>Regresar a inicio</button>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
}

export default Completed1;