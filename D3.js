// console.log("online");

const starWarsCharacters = [
  {
    name: "Luke Skywalker",
    height: 172,
    mass: 277,
    hair_color: "blond",
    skin_color: "fair",
    eye_color: "blue",
    birth_year: "19BBY",
    gender: "male",
  },
  {
    name: "C-3PO",
    height: 167,
    mass: 75,
    hair_color: "n/a",
    skin_color: "gold",
    eye_color: "yellow",
    birth_year: "112BBY",
    gender: "n/a",
  },
  {
    name: "R2-D2",
    height: 96,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, blue",
    eye_color: "red",
    birth_year: "33BBY",
    gender: "n/a",
  },
  {
    name: "Darth Vader",
    height: 202,
    mass: 136,
    hair_color: "none",
    skin_color: "white",
    eye_color: "yellow",
    birth_year: "41.9BBY",
    gender: "male",
  },
  {
    name: "Leia Organa",
    height: 150,
    mass: 49,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "19BBY",
    gender: "female",
  },
  {
    name: "Owen Lars",
    height: 178,
    mass: 120,
    hair_color: "brown, grey",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "52BBY",
    gender: "male",
  },
  {
    name: "Beru Whitesun lars",
    height: 165,
    mass: 75,
    hair_color: "brown",
    skin_color: "light",
    eye_color: "blue",
    birth_year: "47BBY",
    gender: "female",
  },
  {
    name: "R5-D4",
    height: 97,
    mass: 32,
    hair_color: "n/a",
    skin_color: "white, red",
    eye_color: "red",
    birth_year: "unknown",
    gender: "n/a",
  },
  {
    name: "Biggs Darklighter",
    height: 183,
    mass: 84,
    hair_color: "black",
    skin_color: "light",
    eye_color: "brown",
    birth_year: "24BBY",
    gender: "male",
  },
  {
    name: "Obi-Wan Kenobi",
    height: 182,
    mass: 77,
    hair_color: "auburn, white",
    skin_color: "fair",
    eye_color: "blue-gray",
    birth_year: "57BBY",
    gender: "male",
  },
];

/* ESERCIZIO 1
  Crea una variabile chiamata "charactersNames" e assegnale un array vuoto
*/

const charactersNames = [];
// console.log(charactersNames);

/* ESERCIZIO 2
  Utilizzando un ciclo for, cicla l'array "starWarsCharacters".
  Dovrai accedere alla proprietà "name" di ogni oggetto in esso contenuto, e inserirla nell'array "charactersNames" creato precedentemente.
  Come risultato dovresti ottenere qualcosa di simile: ["Luke Skywalker", "C-3PO", "R2-D2", etc..]
*/

for (let i = 0; i < starWarsCharacters.length; i++) {
  charactersNames[i] = starWarsCharacters[i].name;
}
// console.log(charactersNames);

/* ESERCIZIO 3
  Seguendo i passaggi precedenti crea un nuovo array chiamato "femaleCharacters" e inserisci al suo interno tutti gli oggetti femminili.
*/
const femaleCharacters = [];
for (let i = 0; i < starWarsCharacters.length; i++) {
  if (starWarsCharacters[i].gender === "female") {
    femaleCharacters.push(starWarsCharacters[i]);
  }
}
// console.log(femaleCharacters);

/* ESERCIZIO 4
  Crea un oggetto "eyeColor" che abbia le seguenti proprietà: blue, yellow, brown, red, blue-gray.
  Ad ognuna di queste proprietà assegna come valore un array vuoto.
*/

const eyeColor = {
  blue: [],
  yellow: [],
  brown: [],
  red: [],
  "blue-gray": [],
};

// console.log(eyeColor);

/* ESERCIZIO 5
  Utilizza uno switch statement per inserire uno ad uno gli oggetti dei personaggi di "starWarsCharacters" negli array relativi al colore degli occhi precedentemente creati.
  Ogni personaggio dovrà finire nell'array corrispondente al suo colore degli occhi (al valore della sua proprietà "eye_color").
*/

for (let i = 0; i < starWarsCharacters.length; i++) {
  switch (starWarsCharacters[i].eye_color) {
    case "blue":
      eyeColor.blue.push(starWarsCharacters[i].name);
      break;
    case "yellow":
      eyeColor.yellow.push(starWarsCharacters[i].name);
      break;
    case "brown":
      eyeColor.brown.push(starWarsCharacters[i].name);
      break;
    case "red":
      eyeColor.red.push(starWarsCharacters[i].name);
      break;
    case "blue-gray":
      eyeColor["blue-gray"].push(starWarsCharacters[i].name);
      break;
  }
}

// console.log(eyeColor);

/* ESERCIZIO 6
  Usa un while loop per calcolare la massa totale dell'equipaggio. Salvala in una variabile chiamata "crewMass".
*/

let numero = 0;
let crewMass = 0;

while (numero < starWarsCharacters.length) {
  crewMass += starWarsCharacters[numero].mass;
  numero++;
}

// console.log(crewMass);

/* ESERCIZIO 7
  Crea uno if/else statement per rivelare la tipologia di carico, utilizzando la massa totale, di un'ipotetica astronave contenente i personaggi dell'array "starWarsCharacters".

  Se la massa è inferiore a 500 stampa in console: "Ship is under loaded"
  Se la massa è superiore a 500 e inferiore a 700 stampa in console: "Ship is half loaded"
  Se la massa è superiore a 700 e inferiore a 900 stampa in console: "Warning: Load is over 700"
  Se la massa è superiore a 900 e inferiore a 1000 stampa in console: "Critical Load: Over 900"
  Se la massa è superiore a 1000 stampa in console: "DANGER! OVERLOAD ALERT: escape from ship now!"

  Una volta fatto, modifica la massa di qualche elemento dell'equipaggio e vedi se riesci ad ottenere un messaggio diverso.
*/

if (crewMass < 500) {
  console.log("Ship is under loaded");
} else if (crewMass < 700) {
  console.log("Ship is half loaded");
} else if (crewMass < 900) {
  console.log("Warning: Load is over 700");
} else if (crewMass < 1000) {
  console.log("Critical Load: Over 900");
} else if (crewMass >= 1000) {
  console.log("DANGER! OVERLOAD ALERT: escape from ship now!");
}

starWarsCharacters[0].mass = Math.round(Math.random() * 500);
numero = 0;
crewMass = 0;

while (numero < starWarsCharacters.length) {
  crewMass += starWarsCharacters[numero].mass;
  numero++;
}

// console.log(crewMass);

if (crewMass < 500) {
  console.log("Ship is under loaded");
} else if (crewMass < 700) {
  console.log("Ship is half loaded");
} else if (crewMass < 900) {
  console.log("Warning: Load is over 700");
} else if (crewMass < 1000) {
  console.log("Critical Load: Over 900");
} else if (crewMass >= 1000) {
  console.log("DANGER! OVERLOAD ALERT: escape from ship now!");
}

/* ESERCIZIO 8
  Usa un for loop per cambiare il valore della proprietà "gender" di alcuni personaggi dal valore "n/a" a "robot" (Tip: puoi effettuare la riassegnazione del valore corrispondente o creare un nuovo array)
*/

for (let i = 0; i < starWarsCharacters.length; i++) {
  if (starWarsCharacters[i].gender === "n/a") {
    starWarsCharacters[i].gender = "robot";
  }
  // console.log(starWarsCharacters[i].name, starWarsCharacters[i].gender);
}

/* --EXTRA-- ESERCIZIO 9
  Utilizzando gli elementi presenti nell'array "femaleCharacters" rimuovi dall'array "charactersNames" le stringhe corrispondenti a personaggi con lo stesso nome.
  Una volta fatto crea un console.log per controllare la proprietà length di "charactersNames" prima e dopo l'operazione.
*/

console.log(charactersNames.length);

for (let i = 0; i < femaleCharacters.length; i++) {
  for (let n = 0; n < charactersNames.length; n++) {
    if (femaleCharacters[i].name === charactersNames[n]) {
      charactersNames.splice(n, 1);
    }
  }
  // console.log(i);
}

console.log(charactersNames.length);
// console.log(charactersNames);

/* --EXTRA-- ESERCIZIO 10
  Crea una funzionalità che selezioni un elemento casuale dall'array "starWarsCharacters" e ne stampi in console le proprietà in modo discorsivo (a tuo piacimento).
*/

const randomNumber = Math.floor(Math.random() * starWarsCharacters.length);
// console.log(randomNumber);

// console.log(
//   starWarsCharacters[randomNumber].name +
//     " is height " +
//     starWarsCharacters[randomNumber].height +
//     " cm and has a mass of " +
//     starWarsCharacters[randomNumber].mass +
//     " pounds. The hair color of " +
//     starWarsCharacters[randomNumber].name +
//     " is " +
//     starWarsCharacters[randomNumber].hair_color +
//     ". The skin is " +
//     starWarsCharacters[randomNumber].skin_color +
//     ". The eyes are " +
//     starWarsCharacters[randomNumber].eye_color +
//     " and the birth year is " +
//     starWarsCharacters[randomNumber].birth_year,
//   ". The gender is " + starWarsCharacters[randomNumber].gender + "."
// );

// procedo ora ad una versione più raffinata che adatti il linguaggio al genere e alla presenza o meno di capelli.

if (starWarsCharacters[randomNumber].hair_color === "n/a") {
  switch (starWarsCharacters[randomNumber].gender) {
    case "robot":
      console.log(
        starWarsCharacters[randomNumber].name +
          " is " +
          starWarsCharacters[randomNumber].height +
          " cm tall and weighs " +
          starWarsCharacters[randomNumber].mass +
          " pounds. It doesn't have any hair. Its body is " +
          starWarsCharacters[randomNumber].skin_color +
          ". Its vision sensors are " +
          starWarsCharacters[randomNumber].eye_color +
          " and it was constructed in " +
          starWarsCharacters[randomNumber].birth_year +
          ". It is a " +
          starWarsCharacters[randomNumber].gender +
          "."
      );

      break;
  }
} else if (starWarsCharacters[randomNumber].hair_color === "none") {
  switch (starWarsCharacters[randomNumber].gender) {
    case "male":
      console.log(
        starWarsCharacters[randomNumber].name +
          " is " +
          starWarsCharacters[randomNumber].height +
          " cm tall and weighs " +
          starWarsCharacters[randomNumber].mass +
          " pounds. He is bald. His skin is " +
          starWarsCharacters[randomNumber].skin_color +
          " and his eyes are " +
          starWarsCharacters[randomNumber].eye_color +
          ". He was born in " +
          starWarsCharacters[randomNumber].birth_year +
          ". He is " +
          starWarsCharacters[randomNumber].gender +
          "."
      );

      break;

    case "female":
      console.log(
        starWarsCharacters[randomNumber].name +
          " is " +
          starWarsCharacters[randomNumber].height +
          " cm tall and she weighs " +
          starWarsCharacters[randomNumber].mass +
          " pounds. She is bald. Her skin is " +
          starWarsCharacters[randomNumber].skin_color +
          " and her eyes are " +
          starWarsCharacters[randomNumber].eye_color +
          ". She was born in " +
          starWarsCharacters[randomNumber].birth_year +
          ". She is " +
          starWarsCharacters[randomNumber].gender +
          "."
      );

      break;
  }
} else {
  switch (starWarsCharacters[randomNumber].gender) {
    case "male":
      console.log(
        starWarsCharacters[randomNumber].name +
          " is " +
          starWarsCharacters[randomNumber].height +
          " cm tall and weighs " +
          starWarsCharacters[randomNumber].mass +
          " pounds. His hair is " +
          starWarsCharacters[randomNumber].hair_color +
          ". His skin is " +
          starWarsCharacters[randomNumber].skin_color +
          " and his eyes are " +
          starWarsCharacters[randomNumber].eye_color +
          ". He was born in " +
          starWarsCharacters[randomNumber].birth_year +
          ". He is " +
          starWarsCharacters[randomNumber].gender +
          "."
      );

      break;

    case "female":
      console.log(
        starWarsCharacters[randomNumber].name +
          " is " +
          starWarsCharacters[randomNumber].height +
          " cm tall and weighs " +
          starWarsCharacters[randomNumber].mass +
          " pounds. She has " +
          starWarsCharacters[randomNumber].hair_color +
          " hair. Her skin is " +
          starWarsCharacters[randomNumber].skin_color +
          ". Her eyes are " +
          starWarsCharacters[randomNumber].eye_color +
          " and her birth year is " +
          starWarsCharacters[randomNumber].birth_year +
          ". She is " +
          starWarsCharacters[randomNumber].gender +
          "."
      );

      break;
  }
}
