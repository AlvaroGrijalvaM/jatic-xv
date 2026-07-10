const express=require('express');
const cors=require('cors');
const mysql=require('mysql2');

const app=express();
app.use(cors());
app.use(express.json());

const db=mysql.createPool({   //Datos para la conexion con la DB, cambiar a DB en la nube
    host: '82.197.82.133',
    user: 'u670852162_jatic_admin',
    password: '2oz0ZrnSk#T',
    database: 'u670852162_jatic_xv',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true
});

db.getConnection(err => { //Conexion con la DB
    if (err){
        console.error('Error de conexión:',err);
    }else{
        console.log('Conectado a MySQL');
    }
});

// Inserta el asistente a la tabla de solicitudes
app.post('/api/signup1', (req, res) => {
    const {nombre_asistente, apellidos, correo_electronico, telefono, institucion_origen, comprobante_pago}=req.body;
    db.getConnection((err, connection) => {
        if (err){
            console.error("Error de conexión:", err);
        }
        connection.query(`CALL crear_solicitud(?,?,?,?,?,?)`, [nombre_asistente, apellidos, correo_electronico, telefono, institucion_origen, comprobante_pago], (err, resultados) => {
            if (err){
                console.error("Error en la consulta:", err);
                return res.status(500).json({error: "Error en la base de datos"});
            }else{
                return res.json(resultados);
            }
        });
    });
});

// Obtiene la id del asistente en base a su codigo
app.post('/api/signupcode', (req,res) => {
    const {codigo}=req.body;
    db.getConnection((err, connection) => {
        if (err){
            console.error("Error de conexión:", err);
        }
        connection.query(`CALL codigo_a_id_asistente(?)`, [codigo], (err, resultados) => {
            if (err){
                console.error("Error en la consulta:", err);
                return res.status(500).json({error: "Error en la base de datos"});
            }else{
                return res.json(resultados);
            }
        });
    });
});

// Consulta la informacion de los talleres y su cupo disponible
app.get('/api/workshops', (req, res) => {
    db.query(`SELECT * FROM talleres_cupo_disponible`, (err, resultados) => {
        if (err){
            console.error('Error en la consulta:',err);
            res.status(500).json({error: 'Error en la base de datos'});
        }else{
            res.json(resultados);
        }
    });
});

// Registra al asistente a los talleres seleccionados
app.post('/api/signup2', (req, res) => {
    const {id_asistente, id_taller_dia_1, id_taller_dia_2}=req.body;
    db.getConnection((err, connection) => {
        if (err){
            console.error("Error de conexión:", err);
        }
        connection.query(`CALL registrar_a_talleres(?,?,?)`, [id_asistente, id_taller_dia_1, id_taller_dia_2], (err, resultados) => {
            if (err){
                console.error("Error en la consulta:", err);
                return res.status(500).json({error: "Error en la base de datos"});
            }else{
                return res.json(resultados);
            }
        });
    });
});

app.listen(3001, () => {
    console.log(`Servidor corriendo en http://localhost:3001`);
});