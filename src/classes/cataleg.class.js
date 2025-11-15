import { VideoJoc } from "./videojoc.class.js";

/**
 * Classe cataleg que representa un cataleg de videojocs
 */
export class Cataleg {

	#videojocs; // Array dels diferents videojocs

	/**
	 * Constructor
	 */
	constructor() {
		this.#videojocs = []; // Inicialment no conté cap videojoc
	}

	/**
	 * Afegir un videojoc al catàleg
	 * @param {VideoJoc} Videojoc que es vol afegir 
	 */
	afegir(videojoc) {
		this.#videojocs.push(videojoc);
	}

	/**
	 * Llista a través de consola els diferents videojocs
	 */
	llistar() {
		this.#videojocs.forEach(v => {
			console.log(v.descripcio());
		});
	}

	/**
	 * Retorna un array amb els titols dels diferents videojocs
	 * @returns Array que conté els títols dels diferents videojocs
	 */
	llistarTitols() {
		return this.#videojocs.map(v => v.titol);
	}

	/**
	 * Calcular la suma de tots els pres dels videojocs
	 * @returns Suma total dels preus dels videojocs
	 */
	calcularTotalPreus() {
		return this.#videojocs.reduce((acc, item) => acc + item.preu,0);
	}

	/**
	 * Retorna un array de videojocs ordenats pel camp passat per paràmetre
	 * @param {string} camp Camp pel que es vol ordenar
	 * @returns Array de videojocs ordenats pel camp indicat
	 */
	ordenar(camp) {
		let result = []; 

		if (camp === "titol") {
			// Ordenar per titol
			result = this.#videojocs.sort((a,b) => a.titol.localeCompare(b.titol));
		} else if (camp === "genere") {
			// Ordenar per genere
			result = this.#videojocs.sort((a,b) => a.genere.localeCompare(b.genere));
		} else if (camp === "preu") {
			// Ordenar pre preu
			result = this.#videojocs.sort((a,b) => a.preu - b.preu);
		} else {
			// Si no s'especifica cap de les opcions reconegudes retornen sense ordre
			result =  this.#videojocs;
		}
		return result;
	}

}