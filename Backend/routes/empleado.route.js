/**
 * Vamos a crear rutas del servidor
 * creamos un modulo por eso utilizamos express
 * vamos a utilizar como nuestra rest api para 
 * enviar y recibir datos en formato json
 */

 const express = require('express');
 const router = express.Router();
 const empleadoCtrl = require('../controllers/empleado.controller');

// Rutas mas limpias (ordenadas) para el servidor
 router.get('/', empleadoCtrl.getEmpleados); // para obtener todos los empleados
 router.post('/', empleadoCtrl.createEmpleados); // para guardar un nuevo empleado
 router.get('/:id', empleadoCtrl.getUnicoEmpleado); // para obtener un solo empleado, se le pasa el id por la url
 router.put('/:id', empleadoCtrl.editarEmpleado); // para editar un empleado, se le pasa el id por la url y los datos a editar por el body
 router.delete('/:id', empleadoCtrl.eliminarEmpleado); // para eliminar un empleado, se le pasa el id por la url
 
 /* generamos un ejemplo cuando le soliciten 
 algo al servidor por el metodo GET **/  
 /* 
 router.get('/', (req, res) => {  
                                
    res.json({
         status: 'API REST funcionando'
     });
 })  
*/
 module.exports = router;
