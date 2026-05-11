let nombre = "Tanjiro";
let anime = "Demon Slayer";
let edad = 16;

let personaje = {
    nombre: "Tanjiro",
    anime: "Demon Slayer",
    edad: 16,
};
console.log(personaje);
console.log(personaje.anime);
console.log(personaje['nombre']);
console.log(personaje.edad);

personaje.edad = 19;

delete personaje.anime;



