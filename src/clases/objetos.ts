const estudiante = {
    matricula: 'A01233745',
    nombre: 'Abel',
    apellido: 'Camacho',
    edad: 20,
    direccion: {
        ciudad: 'Monterrey',
        cp: 64700
    }
};

console.table(estudiante); //en formate tabla
console.log(estudiante);

const estudiante2 = {...estudiante}; //desestructuracion
estudiante2.nombre = 'Victor';
estudiante2.apellido = 'Rodriguez';
estudiante2.matricula = 'A012345678';
console.log(estudiante2);