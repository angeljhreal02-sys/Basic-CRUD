const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/tareasDB")
.then(()=> console.log("Conectado a MongoDB"))
.catch(err => console.log(err));

/* MongoDB
Servidor → localhost
Puerto → 27017
Base de datos → tareasDB
*/

const Tarea = mongoose.model("Tarea",{
    nombre:String,
    completado:{
        type:Boolean,
        default:false
    }
});


// Obtener tareas
app.get("/tareas", async (req,res)=>{

    const tareas = await Tarea.find();
    res.json(tareas);

});


// Crear tarea
app.post("/tareas", async (req,res)=>{

    const tarea = new Tarea({
        nombre:req.body.nombre
    });

    await tarea.save();

    res.json(tarea);

});


// Eliminar tarea
app.delete("/tareas/:id", async (req,res)=>{

    await Tarea.findByIdAndDelete(req.params.id);

    res.send("eliminado");

});


// Marcar tarea completada
app.put("/tareas/:id", async (req,res)=>{

    const tarea = await Tarea.findById(req.params.id);

    tarea.completado = !tarea.completado;

    await tarea.save();

    res.json(tarea);

});


app.listen(3000,()=>{
    console.log("Servidor corriendo en puerto 3000");
});