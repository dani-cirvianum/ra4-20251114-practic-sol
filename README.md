# Prova pràctica. Segona Part

# Instruccions i Exercicis

- Aquest apartat té una puntuació de **10 punts**.
- Es necessita un mínim de **5 punts** sobre 10 per fer mitjana amb la primera part (prova escrita).
- Per la realització d’aquest apartat es podrà consultar material propi elaborat a mà i amb el vistiplau del docent. **No es podrà consultar cap altra mena de material.**  
- Si es detecta una còpia o bé es consulta alguna mena de material diferent al del punt anterior suposarà un **0 per tots els implicats.**  
- S’haurà d’entregar en el repositori que s’indicarà des del Moodle del mòdul professional.  
- Una vegada descarregat el repositori s’haurà de desconnectar internet. Si es detecta qualsevol connexió a internet suposarà la invalidació de la prova per l’alumne implicat.
- Només es podrà connectar a internet per pujar els canvis definitius al repositori (indicant-ho prèviament a l'equip docent).
- En tot moment ha d'estar visible la barra de tasques de l'ordinador on es vegi que no hi ha connexió a internet.
- L'equip docent, si ho creu convenient, pot demanar que es modifiqui la resolució/configuració de la pantalla per poder observar amb detall tot el que s'està realitzant.
- S'haurà de fer com a mínim **un commit** per cada exercici indicant què s'ha realitzat.

## Context
Treballarem amb un catàleg senzill de videojocs. Segueix les instruccions amb atenció i escriu el codi necessari en cada apartat.  
**Només es poden utilitzar les funcions d’arrays** (`sort`, `flat`, `map`, `reduce`, `filter`) llevat que s’indiqui el contrari. La utilització d’altres funcions pot suposar la invalidació de l’exercici.  
En la correcció es valorarà:
- claredat i ordre del codi
- comentaris del codi
- ús adequat de sintaxi
- que no hi hagi codi innecessari

# Exercici 1. Array d’objectes (2 punts)
**Enunciat:**  
Crea un array anomenat `videojocs`, on cada element sigui un objecte amb les propietats:
- `titol` de tipus `string`
- `genere` de tipus `string`
- `preu` de tipus numèric

**Què fer?**
1. Afegeix-hi 4 videojocs com a mínim.
2. Mostra per consola els títols i els preus de tots els videojocs utilitzant `forEach`.

# Exercici 2. Funcions sobre l’array (2 punts)
**Implementa les funcions:**
- `filtrarPerGenere(genere)`: Retorna un nou array amb els videojocs del gènere indicat.
- `calcularMitjanaPreu()`: Retorna el preu mitjà dels videojocs.

# Exercici 3. Classe `Videojoc`  (3 punts)
**Enunciat:**  
Crea una classe `Videojoc` amb:
- Constructor `(titol, genere, preu)`
- La propietat `preu` i `genere` han de ser **privades**
- Setters i getters per totes les propietats privades
- Mètode `descripcio()` que retorni una frase del tipus:
   "El joc X és del gènere Y i costa Z€."

**A continuació:**  
Converteix l’array `videojocs` creat a l'exercici 1 a instàncies de `Videojoc` i mostra la descripció de cadascun. Recorda que **els preus sempre es mostren amb 2 decimals**.

# Exercici 4. Classe Cataleg (3 punts)
**Enunciat:**  
Crea una classe `Cataleg` amb els mètodes següents:
- `afegir(videojoc)`: Afegeix un videojoc al catàleg.
- `llistar()`: Mostra la descripció de tots els videojocs (utilitzar `forEach`). 
- `llistarTitols()`: Retorna un array amb només els títols.
- `calcularTotalPreus()`: Retorna la suma de tots els preus.
- `ordenar(camp)`: Retorna una array dels videojocs ordenats pel camp passat per paràmetre.

**A continuació:**  
1. Crea una instància del catàleg.  
2. Afegeix-hi els videojocs de l’exercici anterior.  
3. Mostra el resultat de:
   - `llistar()`
   - `llistarTitols()`
   - `calcularTotalPreus()`
   - `ordenar("titol")`
   - `ordenar("genere")`
   - `ordenar("preu")`

**Indicacions finals:**  
- Comprova que el codi està ben comentat i estructurat.  
- Evita l'ús de funcions d'array que no estiguin permeses.  
- Els resultats per consola han de ser clars i fàcils de llegir.
