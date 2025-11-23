
 /* GIK339 – LABB 1: JavaScript Intro, Variabler och Funktioner

 Uppgift 2 - Variabler och scope */


{
    let namn = "Hussein";
    const efternamn = "Mohamed";
    var ålder = 23;
  
    console.log(namn);
    console.log(efternamn);
    console.log(ålder);
  }

  /* REFLEKTION 2

En variabel som deklareras med var är tillgänglig även utanför blocket där den definierades.
let däremot är bundet till blocket och finns därför inte att nå utanför det. Sedan const fungerar på
samma sätt som let när det gäller scope, men värdet kan inte ändras. När jag försöker använda
console.log() utanför blocket för variabler som inte är åtkomliga där, visas felmeddelanden. */


  // UPPGIFT 3 - Jämförelser och specialvärden

console.log("***Testar 3 = 3***");

console.log("3" == 3);  // true
console.log("3" == 2);  // false

console.log("3" === 3); // false
console.log("3" === 2); // false

console.log("***Testar null, NaN och undefined***");

console.log(NaN == NaN);  // false
console.log(NaN === NaN); // false

console.log(null == null);  // true
console.log(null === null); // true

console.log(null == undefined);  // true
console.log(null === undefined); // false

console.log(undefined == undefined);  // true
console.log(undefined === undefined); // true

console.log(undefined ? "truthy" : "falsy");


/* REFLEKTION 3 

== jämför värden efter att JavaScript först gjort en automatisk typomvandling,
   vilket ibland kan ge oväntade resultat. 
   === gör ingen konvertering utan kräver att både typ och värde matchar, 
   och används därför när man vill vara helt säker på jämförelsen.

När JavaScript hamnar i ett sammanhang där det måste avgöra om något är sant eller falskt
   (t.ex. i en if-sats, while-loop eller en ternary-operator),
   omvandlas värdet automatiskt till ett truthy- eller falsy-värde.

 null = ett medvetet tomt värde
   undefined = en variabel eller egenskap som saknar tilldelat värde
   NaN = ett resultat som inte kan tolkas som ett giltigt tal
*/




// UPPGIFT 4 

// Funktionsdeklaration kan anropas före funktionen definieras.
function greet(name) {
    return "Hej " + name;
  }
  const greetValue = greet("name");
  console.log(greetValue);
  
  // Funktionsuttryck funktionen sparas i en variabel.
  const greetExpr = function (name) {
    return "Hej " + name;
  };
  console.log(greetExpr("Adam"));
  
  // Arrow-funktion kortare syntax, men också ett uttryck.
  const greetArrow = (name) => {
    return "Hej " + name;
  };
  console.log(greetArrow("Mikaela"));
  
  let name = "Hussein";
  console.log(name);
  
  /* REFLEKTION 4
  Vi definierar en funktion som tar emot en parameter name. 

  En parameter är ett namn som en funktion använder för att ta emot data.
Den fungerar som en tom plats som fylls med ett värde när funktionen körs.

En variabel är en lagringsplats i programmet där vi kan spara och uppdatera ett värde.

Ett argument är själva värdet som skickas in till funktionen när vi anropar den.

Om parametern "name" ändras, gäller ändringen bara inne i funktionen där den används.
Det påverkar inte variabler utanför funktionen eftersom de befinner sig i ett annat scope.

En global variabel med namnet "name" påverkar programmet utanför funktionerna,
men inne i en funktion har parametern med samma namn företräde. 
De kan alltså ha samma namn eftersom de är separerade av olika scope.

En funktionsdeklaration kan anropas innan den syns i koden tack vare hoisting,
medan funktionsuttryck och arrow-funktioner måste definieras innan de används */