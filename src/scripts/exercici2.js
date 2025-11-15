import { videojocs } from "./exercici1.js"; // Importem els videojocs de l'exercici 1

/**
 * Filtra els videojocs que son del genere indicat
 * @param {string} genere que es vol obtenir
 * @returns {videojoc[]} array dels videojocs del gènere indicat
 */
function filtrarPerGenere(genere) {
	return videojocs.filter(v => v.genere === genere);
}

/**
 * Calcular la mitjana dels preus de tots els videojocs
 * @returns Mitjana dels difeents preus dels videojocs
 */
function calcularMitjanaPreu() {
	return videojocs.reduce ((acc, item) => acc + item.preu,0) / videojocs.length;
}

// Comprovem les funcions
console.log(filtrarPerGenere("genere1"));

console.log(calcularMitjanaPreu())