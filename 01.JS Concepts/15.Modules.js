// ! Modues :

import a, {
  restaurant1,
  restaurant3,
} from "./Example Modules/Chaitanyapuri.js";
import b, {
  restaurant2 as res2,
  restaurant4,
} from "./Example Modules/Dilsuknagar.js";
import c, {
  restaurant2,
  restaurant3 as res3,
} from "./Example Modules/LBnagar.js";

console.log(restaurant1);
console.log(restaurant3());
console.log(a);
console.log(" ");

restaurant4();
console.log(res2);
console.log(b);
console.log(" ");

console.log(restaurant2);
console.log(res3());
console.log(c);
