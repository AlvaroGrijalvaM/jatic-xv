import {useState, useEffect} from 'react';
import {useNavigate, useLocation} from 'react-router-dom';
import {Modal} from 'react-bootstrap';
import axios from 'axios';
import NavigationBar from './Navbar';
import Footer from './Footer';

function SignUp2(){
    //Variables para guardar los talleres
    const [workshopList, setWorkshopList]=useState([]);
    const [day1List, setDay1List]=useState([]);
    const [day2List, setDay2List]=useState([]);
    const [dayBothList, setDayBothList]=useState([]);
    const [day1, setDay1]=useState('');
    const [day2, setDay2]=useState('');
    const [dayBoth, setDayBoth]=useState('');
    //Variables para el control de visibilidad de secciones
    const [open1, setOpen1]=useState(true);
    const [open2, setOpen2]=useState(true);
    const navigate=useNavigate();   //Permite navegar a otras paginas
    const location=useLocation();   //Permite obtener datos de la ubicacion
    const assistantId=location.state.assistantId;

    const [showModal, setShowModal]=useState(false);    //Controla la visibilidad del modal
    
    const toggle1=() => {   //Abre o cierra la seccion del formulario de seleccion de talleres
        setOpen1(!open1);
    };
    const toggle2=() => {   //Abre o cierra la seccion del formulario de datos del asistente
        setOpen2(!open2);
    };

    const confirmSignUp=() => {   //Abre el modal de confirmacion de datos ingresados
        if ((day1!=='' && day2!=='') || dayBoth!==''){    //Si se seleccionaron dos talleres de 1 dia o un taller de 2 dias
            setShowModal(true);
        }else{
            alert('Seleccione talleres para los dos dias');
        }
    };
    const cancelSignUp=() => {   //Cierra el modal de confirmacion de datos ingresados
        setShowModal(false);
    };

    const handleSubmit=async () => {    //Para completar registro a talleres
        setShowModal(false);
        if (dayBoth!==''){  //Si se selecciono  un taller de 2 dias
            try{    //Intenta registrarse al taller de 2 dias seleccionados
                const response=await fetch(`https://jatic.mx/api/signup2`, {
                    method: "POST", headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({id_asistente: assistantId, id_taller_dia_1: dayBoth, id_taller_dia_2: dayBoth}),
                });
                const res=await response.json();
                const result=JSON.stringify(res);   //Regresa el resultado en forma de string
                const success=result[12];   //Recupera el caracter con el valor del resultado
                if (success==='1'){
                    navigate(`/registro_completado`);
                }else{
                    alert('No se enviaron los datos correctamente');
                }
            }catch{ //Si no se pudo conectar a la DB
                alert('Error al intentar enviar los datos');
            }
        }else if (day1!=='' && day2!==''){  //Si no, toma los talleres de 1 dia
            try{    //Intenta registrarse a los talleres de 1 dia seleccionados
                const response=await fetch(`https://jatic.mx/api/signup2`, {
                    method: "POST", headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({id_asistente: assistantId, id_taller_dia_1: day1, id_taller_dia_2: day2}),
                });
                const res=await response.json();
                const result=JSON.stringify(res);   //Regresa el resultado en forma de string
                const success=result[12];   //Recupera el caracter con el valor del resultado
                if (success==='1'){
                    navigate(`/registro_completado`);
                }else{
                    alert('No se enviaron los datos correctamente');
                }
            }catch{ //Si no se pudo conectar a la DB
                alert('Error al intentar enviar los datos');
            }
        }
    };

    useEffect(() => {
        axios.get(`https://jatic.mx/api/workshops`)  //Consulta los talleres y su cupo disponible
        .then((res) => {
            setWorkshopList(res.data);  //Lista de todos los talleres, para mostrar los talleres y su informacion
            //Listas de talleres por dia con espacios disponibles, para el formulario de registro
            setDay1List(res.data.filter(item => item.fechas==='22 de Octubre' && item.espacios_disponibles>0));
            setDay2List(res.data.filter(item => item.fechas==='23 de Octubre' && item.espacios_disponibles>0));
            setDayBothList(res.data.filter(item => item.fechas==='22 y 23 de Octubre' && item.espacios_disponibles>0));
        });
    });

    return(
        <>
            <NavigationBar></NavigationBar>
            <div class='content'>
                <div class='workshop-form'>
                    <h1 class='title'>Registro a talleres</h1>
                    <p class='instruction'>Haga clic en los titulos de las secciones para abrirlas o cerrarlas.</p>
                    <div class='section'>
                        <button class='collapsible' onClick={toggle1}>INFORMACION DE TALLERES</button>
                        {open1 && (
                            <div>
                                <p class='warning' style={{marginTop: '20px', marginBottom: '0'}}>Lea con atencion los requerimientos de los talleres antes de registrarse a estos.</p>
                                <div class="workshop-info">
                                    <p class="time">Horario: <br/> 14:30 - 17:30</p>
                                    <div class="event">
                                        <div class="parallel-sessions">
                                            {workshopList.map(item => (
                                                <div class="session">
                                                    <h4 >{item.numero_taller}</h4>
                                                    <p class="session-title">{item.titulo}</p>
                                                    <p class="speaker">{item.tallerista}</p>
                                                    <p class="location">{item.lugar}</p>
                                                    <p class="dates">{item.fechas}</p>
                                                    <p class="requirements">Requerimientos del asistente: {item.requerimientos_asistente}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div class='section'>
                        <button class='collapsible' onClick={toggle2}>SELECCION DE TALLERES</button>
                        {open2 && (
                            <div class='workshop-select'>
                                <p class='instruction' style={{marginTop: '20px'}}>Seleccione los talleres a los que asistira:</p>
                                <p class='workshop-duration'>Talleres de 1 dia:</p>
                                <fieldset id='day-1'>
                                    <legend>Taller para el dia 1 (22 de Octubre):</legend>
                                    <label>
                                        <input type="radio" id="01" name="day-1" value="" onChange={e => setDay1(e.target.value)} defaultChecked/>
                                        <span>Ninguno</span><br/>
                                    </label>
                                    {day1List.map(item => (
                                        <div>
                                            <label>
                                                <input type="radio" id={item.id_taller} name="day-1" value={item.id_taller} onChange={e => setDay1(e.target.value)}/>
                                                <span for={item.id_taller}>{item.numero_taller}: {item.titulo}</span>
                                            </label>
                                        </div>
                                    ))}
                                </fieldset>
                                <fieldset id='day-2'>
                                    <legend>Taller para el dia 2 (23 de Octubre):</legend>
                                    <label>
                                        <input type="radio" id="02" name="day-2" value="" onChange={e => setDay2(e.target.value)} defaultChecked/>
                                        <span>Ninguno</span><br/>
                                    </label>
                                    {day2List.map(item => (
                                        <div>
                                            <label>
                                                <input type="radio" id={item.id_taller} name="day-2" value={item.id_taller} onChange={e => setDay2(e.target.value)}/>
                                                <span for={item.id_taller}>{item.numero_taller}: {item.titulo}</span>
                                            </label>
                                        </div>
                                    ))}
                                </fieldset>
                                <p class='workshop-duration'>Talleres de 2 dias:</p>
                                <fieldset id='day-both'>
                                    <legend>Taller para ambos dias (22 y 23 de Octubre):</legend>
                                    <label>
                                        <input type="radio" id="03" name="day-both" value="" onChange={e => setDayBoth(e.target.value)} defaultChecked/>
                                        <span>Ninguno</span><br/>
                                    </label>
                                    {dayBothList.map(item => (
                                        <div>
                                            <label>
                                                <input type="radio" id={item.id_taller} name="day-both" value={item.id_taller} onChange={e => setDayBoth(e.target.value)}/>
                                                <span for={item.id_taller}>{item.numero_taller}: {item.titulo}</span>
                                            </label>
                                        </div>
                                    ))}
                                </fieldset>
                                <p class='warning'>
                                    Nota: Si selecciona algun taller de 2 dias, se ignoraran los talleres individuales y 
                                    se registrara unicamente al taller de 2 dias.
                                </p>
                            </div>
                        )}
                    </div>
                    <button class='confirm-button' onClick={confirmSignUp}>Completar</button>
                </div>
            </div>

            <Modal className='modal2' show={showModal} onHide={cancelSignUp} backdrop="static" animation={false}>
                <Modal.Header class='modal-header'>
                    <Modal.Title class='modal-title'>Confirmacion</Modal.Title>
                    <button className='x-button' onClick={cancelSignUp}>x</button>
                </Modal.Header>
                <Modal.Body class='modal-body'>
                <p class='modal-text'>Confirme los talleres seleccionados:</p>
                {day1!=="" && day2!=="" && dayBoth==="" &&    //Si no se selecciono un taller de dos dias
                    <div>
                        <input type='text' class='text' value={'Taller del dia 1: '+workshopList[day1-1].numero_taller} disabled/><br/>
                        <input type='text' class='text' value={'Taller del dia 2: '+workshopList[day2-1].numero_taller} disabled/>
                    </div>
                } 
                {dayBoth!=="" &&    //Si se selecciono un taller de dos dias
                    <div>
                        <input type='text' class='text' value={'Taller del dia 1: '+workshopList[dayBoth-1].numero_taller} disabled/><br/>
                        <input type='text' class='text' value={'Taller del dia 2: '+workshopList[dayBoth-1].numero_taller} disabled/>
                    </div>
                }   
                </Modal.Body>
                <Modal.Footer class='modal-footer'>
                    <button className='confirm-button' onClick={handleSubmit}>Confirmar</button>
                    <button className='cancel-button' onClick={cancelSignUp}>Cancelar</button>
                </Modal.Footer>
            </Modal>
            <Footer></Footer>
        </>
    );
}

export default SignUp2;