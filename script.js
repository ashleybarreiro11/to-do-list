const ingresarTarea = document.getElementById("ingresar-tarea")
const botonAgregar = document.getElementById("boton-agregar")
const listaTareas = document.getElementById("lista-tareas")

const Tareas = []
function obtenerTareasLocalStorage() {
    const tareasGuardadas = localStorage.getItem("tareasLocal")
    console.log(tareasGuardadas);
    const tareasJSON = JSON.parse(tareasGuardadas)
    return tareasJSON
}

function guardarTareasLocalStorage(tareas) {
    localStorage.setItem("tareasLocal", tareas)
}

function mostrarTareas() {
    const tareasObjeto = obtenerTareasLocalStorage()
    listaTareas.innerHTML = ""
    tareasObjeto.forEach((tarea, index) => {
        if (tarea.completada) {
            listaTareas.innerHTML +=  `
       <div class="tarea">
          <p class="completada">${tarea.text}</p>
          <div class="botones-tarea">
            <button class="btn_ok" onclick = "completarTarea(${index})" id="botonok">no completada</button>
            <button class="btn_eliminar" onclick = "eliminarTarea(${index})">eliminar</button>
          </div>
        </div>
       ` 
        } else {
            listaTareas.innerHTML +=  `
       <div class="tarea">
          <p class="texto-tarea">${tarea.text}</p>
          <div class="botones-tarea">
            <button class="btn_ok" onclick = "completarTarea(${index})" id="botonok">completada</button>
            <button class="btn_eliminar" onclick = "eliminarTarea(${index})">eliminar</button>
          </div>
        </div>
       ` 
        }
       
    });
}

function completarTarea(index) {
    const tareasCompletas = obtenerTareasLocalStorage()
    tareasCompletas[index].completada = !tareasCompletas[index].completada
    const tareasCompletasString = JSON.stringify(tareasCompletas)
    guardarTareasLocalStorage(tareasCompletasString)
    mostrarTareas()
}

function eliminarTarea(index) {
    Tareas.splice(index, 1)
    const tareasEliminadas = obtenerTareasLocalStorage()
    tareasEliminadas.splice(index, 1)
    const tareasEliminadasString = JSON.stringify(tareasEliminadas)
    guardarTareasLocalStorage(tareasEliminadasString)
    mostrarTareas()
}

function nuevaTarea() {
    const tarea = ingresarTarea.value 
    Tareas.push({
        text:tarea,
        completada: false
    })
    console.log(Tareas)
    const tareastring =  JSON.stringify(Tareas)
    guardarTareasLocalStorage(tareastring)
    obtenerTareasLocalStorage()
    mostrarTareas()
}

mostrarTareas()
