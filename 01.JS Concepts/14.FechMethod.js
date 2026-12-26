// ! Fetch() :

// ? Example :

// async () => {
//   try {
//     let res = await fetch("https://dummy.json.com/recipes");
//     let { recipes } = await res.json();
//     console.log(recipes);
//   } catch (err) {
//     console.log(err);
//   }
// };

// ? Example 2 :

async function fetchData2() {
  try {
    let res = await fetch("https://dummy.json.com/recipes");
    let { recipes } = await res.json();
    console.log(recipes);
  } catch (err) {
    console.log(err);
  }
}
fetchData2();
