// preguntar por la velociadad del vehiculo
let velocidad = parseInt(prompt("Ingrese la velocidad del vehículo (km/h):"));

// verificar el valor ingresado
if (velocidad < 30) {
    alert("Muy lento"); //menor a 30 muy lento
} else if (velocidad >= 30 && velocidad <= 60) {
    alert("Velocidad moderada"); //Entre 30 y 60 → “Velocidad moderada”
} else if (velocidad >= 61 && velocidad <= 100) {
    alert("Rápido"); //Entre 61 y 100 → “Rápido”
} else {
    alert("Muy rápido"); //Mayor a 100 → “Muy rápido”
}
