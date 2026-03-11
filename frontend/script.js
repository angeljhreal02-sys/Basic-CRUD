const API = "http://localhost:3000/tareas";

async function cargarTareas(){

    const res = await fetch(API);
    const tareas = await res.json();

    const lista = document.getElementById("listaTareas");
    lista.innerHTML="";

    tareas.forEach(tarea => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked = tarea.completado;

        checkbox.onclick = () => completarTarea(tarea._id);

        const span = document.createElement("span");
        span.textContent = tarea.nombre;

        if(tarea.completado){
            span.style.textDecoration="line-through";
        }

        const btn = document.createElement("button");
        btn.textContent="Eliminar";
        btn.onclick = () => eliminarTarea(tarea._id);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);

        lista.appendChild(li);

    });

}

async function agregarTarea(){

    const input = document.getElementById("tareaInput");

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            nombre:input.value
        })
    });

    input.value="";
    cargarTareas();

}

async function eliminarTarea(id){

    await fetch(API+"/"+id,{
        method:"DELETE"
    });

    cargarTareas();

}

async function completarTarea(id){

    await fetch(API+"/"+id,{
        method:"PUT"
    });

    cargarTareas();

}

cargarTareas();