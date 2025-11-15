// Creem array de videojocs
export const videojocs = [
	{
		titol: "titol1",
		genere: "genere1",
		preu: 10
	},
	{
		titol: "titol2",
		genere: "genere1",
		preu: 15.30
	},
	{
		titol: "titol3",
		genere: "genere2",
		preu: 45
	},{
		titol: "titol4",
		genere: "genere3",
		preu: 8
	}
];

// Mostrar titols i preus
function mostrarDades() {
	videojocs.forEach ( v =>  {
		console.log (v.titol + " - " + v.preu);
	});
}