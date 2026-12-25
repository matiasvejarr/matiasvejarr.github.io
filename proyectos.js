// Edita SOLO esta lista para agregar, quitar o cambiar proyectos.
const proyectos = [
  {
    nombre: "TaskNova",
    texto: "Gestor de tareas en JavaScript que guarda las tareas en el navegador.",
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
