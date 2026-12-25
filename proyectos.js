// Edita SOLO esta lista para agregar, quitar o cambiar proyectos.
const proyectos = [
  {
    nombre: "Coexpresión CAMTA–XTH en frutilla",
    texto: "Análisis de RNA-seq en aquenio y receptáculo a lo largo de la maduración con WGCNA. En desarrollo.",
    url: "https://github.com/matiasvejarr/fragaria-camta-xth"
  },
  {
    nombre: "TaskNova",
    texto: "Gestor de tareas con inicio de sesión de Google y Firestore.",
    url: "https://github.com/matiasvejarr/TaskNova"
  }
];

for (const p of proyectos) {
  const art = document.createElement("article");
  const h = document.createElement("h3");
  const a = document.createElement("a");
  const t = document.createElement("p");
  a.href = p.url;
  a.textContent = p.nombre;
  t.textContent = p.texto;
  h.append(a);
  art.append(h, t);
  document.getElementById("proyectos").append(art);
}
