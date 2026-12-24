// ! Destructuring : is used to Extract the values from Arrays and Objects.

// ! Array Destructuring :
// * used to Extract values Based on the Position(index).

// ? Ex :
let random = ["Chai", "Biscuit", "MuskMellon", "Boost", "Coffe"];
let [r1, r2, r3, r4, r5] = random;
console.log(r1);
console.log(r2);
console.log(r4);

// TODO Skippng Values :

// ? Ex :

let nestedArray = ["Chair", "Door", ["AC", ["Mic", ["pen"]]]];
let [, , [, [, [pen]]]] = nestedArray;
console.log(pen);

// ? EX :

let numbers = [1, 2, [3, [4, 5, [6, [8, 9, [10, [11, [12]]]]]]]];
let [, , [, [, , [, [, , [n1, [, [n2]]]]]]]] = numbers;
console.log(n1);
console.log(n2);

// ! Object Destructuring :
// * Extract values Based on Proprty name.

// ? EX :

let food = {
  name: "Chiken Jucy Mandi",
  place: "Elite Mandi",
  price: 350,
};

let { place } = food; //* in heare we can directly Specify the Propery.
console.log(place);

// TODO Renaming Variables :

//*Example 2
let movie = {
  title: "Peddi",
  actor: "Ramcharan",
  actress: "Jahnvi Kapoor",
  rating: 2.5,
};

let { actor: hero, actress: heroine } = movie;
console.log(hero);
console.log(heroine);

//!Nested Object Destructuring

//*Example 3
let drinks = {
  day: "Sunday",
  place: {
    area: "Chaitanyapuri",
    location: {
      floor: 4,
      room: 2,
    },
  },
};
let {
  day,
  place: {
    location: { room },
  },
} = drinks;
console.log(day); //Sunday
console.log(room); //2

//!Mixed Destructuring
// Combination of Array and Object Destructuring.
let bioData = {
  name: "Monty",
  skills: {
    extraCurricular: ["Singing", "Dancing", "Cricket"],
    technical: [
      {
        frontend: ["Html", "Css", "Js", ["ReactJs", ["Redux"]]],
      },
    ],
  },
};
let {
  skills: {
    extraCurricular: [, d1],
    technical: [
      {
        frontend: [, , , [r1]],
      },
    ],
  },
} = bioData;
console.log(d1);
console.log(r1);

//!Summary
/*
Array Destructuring
--------------------
Based on Position

Object Destructuring
--------------------
Based on Property Name

Nested Destructuring
--------------------
Used to extract deeply nested values

*/

//!Points

//*Destructuring was introduced in ES6.
//*Array Destructuring works based on index position.
//*Object Destructuring works based on property names.
//*Values can be skipped in Array Destructuring.
//*Variables can be renamed in Object Destructuring.
//*Rest Operator can collect remaining values.
//*Destructuring is heavily used in React.
