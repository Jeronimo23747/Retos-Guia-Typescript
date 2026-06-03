const notas: number[] = [4.3, 2.2, 3.4, 1.1, 4.6, 3.8];

notas.forEach((nota, index) => {
  const estado = nota >= 3.0 ? "APROBADO" : "REPROBADO";

  console.log(`Estudiante ${index + 1}: Nota ${nota} - ${estado}`);
});