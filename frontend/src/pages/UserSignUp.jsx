import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Modal} from 'react-bootstrap';
import validator from 'validator';
import PhoneInput from 'react-phone-number-input';
import NavigationBar from './Navbar';
import Footer from './Footer';
import './react-phone-number-input.css';

function SignUp1(){
    //Variables para guardar los datos del asistente
    const [name, setName]=useState('');
    const [lastname, setLastname]=useState('');
    const [email, setEmail]=useState('');
    const [phone, setPhone]=useState('');
    const [institute, setInstitute]=useState('');
    const [receipt, setReceipt]=useState('');
    const [code, setCode]=useState('');

    const [showModal, setShowModal]=useState(false);    //Controla la visibilidad del modal
    const navigate=useNavigate();   //Permite navegar a otras paginas

    const confirmSignUp=() => {   //Abre el modal de confirmacion de datos ingresados
        if (name!=='' && lastname!=='' && email!=='' && phone!=='' && institute!=='' && receipt!==''){    //Si se llenaron todos los campos
            setShowModal(true);
        }else{  //Si no se llenaron todos los datos
            alert('Ingrese los datos solicitados');
        }
    };
    const cancelSignUp=() => {   //Cierra el modal de confirmacion de datos ingresados
        setShowModal(false);
    };

    const handleSignUp=async () => {    //Para iniciar registro
        setShowModal(false);
        const verifyEmail=validator.isEmail(email);
        const verifyPhone=validator.isMobilePhone(phone);
        if (verifyEmail && verifyPhone){    //Si se han validado correo electronico y telefono
            try{    //Intenta crear solicitud con los datos ingresados
                const response=await fetch(`https://jatic.mx/api/signup1`, {
                    method: "POST", headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({nombre_asistente: name, apellidos: lastname, correo_electronico: email, 
                    telefono: phone, institucion_origen: institute, comprobante_pago: receipt}),
                });
                const res=await response.json();
                const result=JSON.stringify(res);   //Regresa el resultado en forma de string
                const success=result[12];   //Recupera el caracter con el valor del resultado
                if (success==='1'){ //1 es creado, 0 es no creado
                    navigate(`/registro_iniciado`);
                }else{
                    alert('No se inicio el registro correctamente');
                }
            }catch{ //Si no se pudo conectar a la DB
                alert('Error al intentar enviar los datos');
            }
        }else{  //Si el correo electronico o telefono fallaron en la validacion
            alert('Correo electronico o telefono invalidos');
        }
    };

    const handleSignUp2=async () => {   //Si se ha iniciado registro previamente y se ha obtenido el codigo de asistente
        if (code!==''){    //Si se ingreso el codigo de asistente
            try{    //Consulta si hay un asistente con el codigo ingresado
                const response=await fetch(`https://jatic.mx/api/signupcode`, {
                    method: "POST", headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({codigo: code}),
                });
                const res=await response.json();
                const result=JSON.stringify(res[0]);   //Regresa el resultado en forma de string
                const id=result.replace(/[^0-9]/g, "");    //Remueve todos los caracteres no numericos
                if (id!==0){ //Id 0 corresponde a assitente no encontrado
                    navigate(`/registro_talleres`, {state: {assistantId: id}}); //Envia a la parte 2 del asistente y envia su id
                }else{
                    alert('El codigo ingresado no es valido.');
                }
            }catch{ //Si no se pudo conectar a la DB
                alert('Error al intentar validar el codigo');
            }
        }else{  //Si no se ingreso codigo de asistente
            alert('Ingrese el codigo de asistente');
        }
    };

    return(
        <>
            <NavigationBar></NavigationBar>
            <div class='content'>
                <div class='signup-form'>
                    <h1 class='title'>Continuar registro de asistente</h1>
                    <p class='instruction'>
                        Ingrese el codigo que se le envio por correo electronico (el codigo es enviado una vez inicie 
                        el registro y se compruebe su pago):
                    </p>
                    <input type='text' class='text' value={code} onChange={e => setCode(e.target.value)} placeholder='Codigo de asistente'/><br/>
                    <button class='confirm-button' onClick={handleSignUp2}>Continuar</button>
                </div>
            </div>

            <div class='content'>
                <div class='signup-form'>
                    <h1 class='title'>Iniciar registro de asistente</h1>
                    <p class='instruction'>Ingrese los datos solicitados:</p>
                    <input type='text' class='text' value={name} onChange={e => setName(e.target.value)} placeholder='Nombre(s)'/><br/>
                    <input type='text' class='text' value={lastname} onChange={e => setLastname(e.target.value)} placeholder='Apellido(s)'/><br/>
                    <input type='email' class='text' style={{marginBottom: '0'}} value={email} onChange={e => setEmail(e.target.value)} placeholder='Correo electronico'/>
                    <p class='label' style={{color: '#f87821'}}>
                        Nota: Asegurese de que su correo electronico sea valido, ya que aqui se le enviara el codigo de 
                        asistente necesario para continuar su registro
                    </p><br/>
                    <div class='phone'>
                        <PhoneInput value={phone} onChange={setPhone} defaultCountry='MX' placeholder='Numero de telefono'/>
                    </div>
                    <select class='select' name='institute' value={institute} onChange={e => setInstitute(e.target.value)}>
                        <option value="">Institucion de origen</option>
                        <option value="UTSLRC">Universidad Tecnológica de San Luis Río Colorado (UTSLRC)</option>
                        <option value="UTH">Universidad Tecnológica de Hermosillo (UTH)</option>
                        <option value="UTN">Universidad Tecnológica de Nogales (UTN)</option>
                        <option value="UTPP">Universidad Tecnológica de Puerto Peñasco (UTPP)</option>
                        <option value="UTS">Universidad Tecnológica del Sur de Sonora (UTS)</option>
                        <option value="UTE">Universidad Tecnológica de Etchojoa (UTE)</option>
                        <option value="UTG">Universidad Tecnológica de Guaymas (UTG)</option>
                        <option value="Otra">Otra</option>
                    </select><br/>
                    <input type="text" class='text' value={receipt} onChange={e=> setReceipt(e.target.value)} placeholder='Referencia de pago / Clave de rastreo'/><br/>
                    <button class='confirm-button' onClick={confirmSignUp}>Enviar</button>
                </div>
            </div>

            <Modal className='modal' show={showModal} onHide={cancelSignUp} backdrop="static" animation={false}>
                <Modal.Header class='modal-header'>
                    <Modal.Title class='modal-title'>Confirmacion</Modal.Title>
                    <button className='x-button' onClick={cancelSignUp}>x</button>
                </Modal.Header>
                <Modal.Body class='modal-body'>
                    <p class='modal-text'>Confirme los datos ingresados:</p>
                    <input type='text' class='text' value={'Nombre completo: '+name+' '+lastname} disabled/><br/>
                    <input type='email' class='text' value={'Correo electronico: '+email} disabled/>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <PhoneInput value={phone} onChange={setPhone} international={true} disabled/>
                    </div>
                    <input type='text' class='text' value={'Institucion de origen: '+institute} disabled/><br/>
                    <input type='text' class='text' value={'Referencia de pago / Clave de rastreo: '+receipt} disabled/><br/>
                </Modal.Body>
                <Modal.Footer class='modal-footer'>
                    <button className='confirm-button' onClick={handleSignUp}>Confirmar</button>
                    <button className='cancel-button' onClick={cancelSignUp}>Cancelar</button>
                </Modal.Footer>
            </Modal>
            <Footer></Footer>
        </>
    );
}

export default SignUp1;