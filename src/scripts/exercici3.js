import {VideoJoc} from '../classes/videojoc.class.js';
import { videojocs } from './exercici1.js';

// Creem els videojocs
// Els podiem crear manualment o bé amb un map
// En aquest cap utilitzarem map per convertir l'array a objectes
const dades = videojocs.map(v => new VideoJoc(v.titol, v.genere, v.preu));

dades.forEach( v=> {
	console.log(v.descripcio())
})
