
const tareas = [
  { titulo: "Estudiar redes para CCNA", prioridad: "alta", estado: "pendiente" },
  { titulo: "Repasar código en Visual Studio Code", prioridad: "media", estado: "completada" }
];

const lista = document.querySelector("#lista-tareas");

function esTituloValido(titulo) {
  const textoLimpio = titulo.trim();
  return textoLimpio.length >= 3 && textoLimpio.length <= 80;
}

function crearTarea(titulo, prioridad = "media") {
  if (!esTituloValido(titulo)) {
    console.log("Error: el título debe tener entre 3 y 80 caracteres.");
    return false;
  }
  tareas.push({
    titulo: titulo.trim(),
    prioridad: prioridad,
    estado: "pendiente"
  });
  renderTareas();
  return true;
}

function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

function listar() {
  console.log("--- Lista actual de tareas ---");
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    lista.append(li);
  }
}

renderTareas();
