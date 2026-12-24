// ! Spread Operator :
// * Used to Spred the One String or Value

// ? Spread Operator With An Array :

let dmart = ["Maggi", "Chocolate", "Chips", "Popcorn"];

let vmart = dmart; // ['Maggi', 'Chocolate', 'Chips', 'Popcorn']
let rmart = [...dmart]; // ['Maggi', 'Chocolate', 'Chips', 'Popcorn']
console.log(rmart);
console.log(vmart);

// ? Combining Array.

let frontend = ["Html", "Css", "Js"];
let backend = ["Python"];
let fullStack = [...frontend, ...backend];
console.log(fullStack);

// ? Spread Operator with Objects :

let obj1 = {
  name: "Ravi Sir",
};

let obj2 = {
  subject: "SQl",
};

let obj = {
  ...obj1,
  ...obj2,
  subject: "Power BI",
};

console.log(obj);

//@Spread Operator with Strings
let str = "Orange";
//@String Spread Inside Array
console.log([...str]);
//@String Spread Inside Object
console.log({ ...str });

//!REST PARAMETER (...)

//@Definition
// Rest Parameter collects multiple arguments
// into a single array.

//*Example
function demo(name, subject, duration, ...skills) {
  console.log(name);
  console.log(subject);
  console.log(duration);
  console.log(skills); //["Singing","Dancing","Cooking"]
}
demo("Pavan", "Core Java", 90, "Singing", "Dancing", "Cooking");

//!Points

//*Spread and Rest use the same (...) syntax.
//*Spread expands values.
//*Rest collects values.
//*Spread can be used with Arrays, Objects, and Strings.
//*Rest can only be used in function parameters.
//*Rest Parameter always returns an array.
//*Rest Parameter must be the last parameter.
//*In object spread, latest property overrides previous property.
//*Spread Operator is heavily used in React state updates.
