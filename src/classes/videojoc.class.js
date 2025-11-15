/**
 * Classe videojoc
 */
export class VideoJoc {
	#genere; // Propietat privada Gènere del videojoc
	#preu; // Propietat privada. Preu del videojoc

	/**
	 * Constructor del videojoc
	 * @param {string} titol Titol del videojoc
	 * @param {string} genere Gènere del videojoc
	 * @param {number} preu Preu del videojoc 
	 */
	constructor(titol, genere, preu) {
		this.titol = titol;
		this.#genere = genere;
		this.#preu = preu;
	}

	/**
	 * Setter de gènere
	 */
	set genere(genere) {
		this.#genere = genere;
	}

	/**
	 * Getter de gènere
	 */
	get genere() {
		return this.#genere;
	}

	/**
	 * Setter del preu
	 */
	set preu(preu) {
		this.#preu = preu;
	}

	/**
	 * Getter del preu
	 */
	get preu() {
		return this.#preu;
	}

	/**
	 * Descripció del videojoc
	 * @returns String que mostra la informació del videojoc
	 */
	descripcio() {
		return `El videojoc ${this.titol} és del gènere ${this.#genere} i costa ${this.#preu.toFixed(2)}€`;
	}
}

