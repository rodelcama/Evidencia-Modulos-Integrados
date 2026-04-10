const mongoose = require('mongoose');
const {Schema} = mongoose;

// creamos el esquema de datos para los empleados, es decir, como se va a ver cada empleado en la base de datos
const EmpleadoSchema = new Schema({
    name: {type:String, require:true},
    position: {type:String, require:true},
    office: {type:String, require:true},
    salary: {type:Number, require:true},
});

module.exports = mongoose.model('Empleado', EmpleadoSchema);
