



/*Min funktion toUpperCase som ska testas.
tar en parameter (input) som är en sträng, 
Använder JS egna metod som resturnerar en ny sträng där alla bokstäver är omvandlade till stora bokstäver (versaler).
*/
function toUpperCase(input) {
  return input.toUpperCase();
}

//Exportera funktionen så att den kan användas i min testfil (toUpperCase.test.js).
module.exports = toUpperCase;