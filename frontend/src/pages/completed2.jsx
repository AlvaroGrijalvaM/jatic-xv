import {useNavigate} from 'react-router-dom';
import NavigationBar from './Navbar';
import Footer from './Footer';

function Completed2(){
    const navigate=useNavigate();   //Permite navegar a otras paginas
    return(
        <>
            <NavigationBar></NavigationBar>
            <div class='content'>
                <div class='signup-form'>
                    <h1 class='title2'>Registro de asistente completado</h1>
                    <p class='instruction'>
                        Ha completado su proceso de registro de forma exitosa. Solo necesita esperar al inicio del evento.
                    </p>
                    <button class='return-button' onClick={() => navigate('/')}>Regresar a inicio</button>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
}

export default Completed2;