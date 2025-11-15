import { VideoJoc } from '../classes/videojoc.class.js';
import { videojocs } from './exercici1.js';
import { Cataleg } from '../classes/cataleg.class.js';

const dades = videojocs.map(v => new VideoJoc(v.titol, v.genere, v.preu));

const cat = new Cataleg(); // Creem el cataleg;
dades.forEach(v => {
	cat.afegir(v); // Afegim els diferents videojocs al cataleg
})

// Llistar els diferents videojocs del catàleg
cat.llistar();

console.log(cat.llistarTitols())

console.log(cat.calcularTotalPreus())

console.log(cat.ordenar("titol"));
console.log(cat.ordenar("genere"));
console.log(cat.ordenar("preu"));