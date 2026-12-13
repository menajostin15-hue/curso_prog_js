
const tareas = [
  { titulo: "Estudiar redes para CCNA", prioridad: "alta", estado: "pendiente" },
  { titulo: "Repasar código en Visual Studio Code", prioridad: "media", estado: "completada" }
];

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


listar();
console.log("Tareas pendientes:", contarPendientes());
