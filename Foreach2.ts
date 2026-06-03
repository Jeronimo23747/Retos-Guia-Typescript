type Evento = {
descripcion: string;
prioridad: "alta" | "media" | "baja";
};

const eventos: Evento[] = [
  { descripcion: "Fallo en el servidor", prioridad: "alta" },
  { descripcion: "Actualización de sistema", prioridad: "media" },
  { descripcion: "Limpieza de logs", prioridad: "baja" },
  { descripcion: "Error en login", prioridad: "alta" },
  { descripcion: "Revisión de reportes", prioridad: "media" }
];

eventos.forEach(evento => {
let color = "";

switch (evento.prioridad) {
case "alta":
color = "🔴";
break;
case "media":
color = "🟡";
break;
case "baja":
color = "🟢";
break;
}

console.log(`${color} ${evento.descripcion}`);
});