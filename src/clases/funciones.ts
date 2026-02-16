function saludar(nombre:string)
{
    return `Hola ${nombre}`;
}

const saludarFlecha =(nombre:string):string=> //Funciones de flecha, anteriores y funcionan =
{
    return `Hola ${nombre}`;
}



const msg = saludar('Abel');
const msg2 = saludarFlecha('Victor');

console.log(msg);
console.log(msg2);



