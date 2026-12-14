/**
 * Part 1
 *
 * In this file, we're going to practice
 * creating and accessing data structues.
 *
 * See the README for detailed instructions,
 * and read every instruction carefully.
 */

//////////////////////////////////////////////////////////////////////
// Step 1 - Object Creation //////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
// 1. Create a variable named animal and assign it to an empty object
var animal = {};

// 2. Using dot notation, give animal a property named species
animal.species = "dog";

// 3. Using bracket notation, give animal a property called name
animal["name"] = "Buddy";

// 4. Using either notation, give animal a property called noises with an empty array
animal.noises = [];

// 5. Print your animal Object to the console
console.log(animal);



//////////////////////////////////////////////////////////////////////
// Step 2 - Array Creation ///////////////////////////////////////////
//////////////////////////////////////////////////////////////////////

// 1. Create a variable named noises and assign it to an empty array.
var noises = [];

// 2. Using bracket notation give noises its first element.
noises[0] = 'woof';

// 3. Using an array function add another noise to the end of noises.
noises.push('bark');

// 4-6. Find the function that places an element at the beginning of the array (unshift) and add an element.
noises.unshift('growl');

// 7. Using bracket syntax again, add another element to the end of noises dynamically.
noises[noises.length] = 'howl';

//////////////////////////////////////////////////////////////////////
// Step 3 - Combining Step 1 and 2 ///////////////////////////////////
//////////////////////////////////////////////////////////////////////

animal["noises"] = noises;
animal["noises"].push("roar");
console.log(animal);


/* *******************************************************************
 * Step 4 - Review
 *
 * 1. What are the different ways you can access properties on objects?
 *
 * 2. What are the different ways of accessing elements on arrays?
 *
 * *******************************************************************
 */

/* *******************************************************************
 * Step 5 - Take a Break!
 *
 * It's super important to give your brain and yourself
 * a rest when you can! Grab a drink and have a think!
 * For like 10 minutes, then, BACK TO WORK! :)
 * *******************************************************************
 */

//////////////////////////////////////////////////////////////////////
// Step 6 - A Collection of Animals //////////////////////////////////
//////////////////////////////////////////////////////////////////////

// 1. Create a variable named `animals` and assign it to an empty array.
var animals = [];

// 2. Push our `animal` created in earlier steps to `animals`.
animals.push(animal);

// 3. `console.log` `animals`. What does it look like?
console.log(animals);

// 4. Create a variable called `duck` and assign it to the given data.
var duck = {
  species: 'duck',
  name: 'Jerome',
  noises: ['quack', 'honk', 'sneeze', 'woosh']
};

// 5. Push `duck` to `animals`.
animals.push(duck);

// 6. `console.log` `animals`. What does it look like?
console.log(animals);

// 7. Create two more animal objects each with a species, a name,
// and at least two sounds (`noises`), and add each to `animals`.
var cat = {
  species: 'cat',
  name: 'Mochi',
  noises: ['meow', 'purr']
};

var dog = {
  species: 'dog',
  name: 'Buster',
  noises: ['woof', 'bark', 'pant']
};

animals.push(cat);
animals.push(dog);

// 8. `console.log` `animals`, and `console.log` the length of `animals`.
console.log(animals);
console.log(animals.length);

//////////////////////////////////////////////////////////////////////
// Step 7 - Making Friends ///////////////////////////////////////////
//////////////////////////////////////////////////////////////////////

var friends = [];
function getRandom(array) {
  return Math.floor(Math.random() * array.length);
}

animals[3].friends = [];
animals[3].friends.push(animals[getRandom(animals)].name);
/**
 * Nice work! You're done Part 1. Pat yourself on the back and
 * move onto Part 2 in the file called "functions.js"
 */



//////////////////////////////////////////////////////////////////////
// DON'T REMOVE THIS CODE ////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
var animal, noises, animals, friends, getRandom;
if((typeof process !== 'undefined') &&
   (typeof process.versions.node !== 'undefined')) {
     module.exports.animal = animal || null;
     module.exports.noises = noises || null;
     module.exports.animals = animals || null;
     module.exports.friends = friends || null;
     module.exports.getRandom = getRandom || null;
}