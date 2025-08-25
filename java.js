// Definimos la cola como un arreglo vacío
let cola = [];

// Función para agregar paciente (enqueue)
function agregarPaciente(nombre) {
    // push() agrega un elemento al final del arreglo
    cola.push(nombre);
    console.log(" Paciente agregado: " + nombre);
}

// Función para atender paciente (dequeue)
function atenderPaciente() {
    if (cola.length === 0) {
        // Si la cola está vacía
        console.log(" No hay pacientes en espera.");
    } else {
        // shift() elimina y devuelve el primer elemento del arreglo
        let atendido = cola.shift();
        console.log(" Atendiendo al paciente: " + atendido);
    }
}

// Función para mostrar los pacientes en espera
function mostrarPacientes() {
    if (cola.length === 0) {
        console.log("No hay pacientes en espera.");
    } else {
        console.log(" Pacientes en espera: " + cola.join(", "));
    }
}

// ----------------------
// Simulación del sistema
// ----------------------

agregarPaciente("Ana");      // llega Ana
agregarPaciente("Carlos");   // llega Carlos
agregarPaciente("María");    // llega María

mostrarPacientes();          // muestra la cola actual

atenderPaciente();           // atiende al primero (Ana)
mostrarPacientes();          // muestra la cola actual

atenderPaciente();           // atiende al siguiente (Carlos)
mostrarPacientes();          // muestra la cola actual

agregarPaciente("Pedro");    // llega Pedro
agregarPaciente("Luisa");    // llega Luisa
mostrarPacientes();          // muestra la cola actual