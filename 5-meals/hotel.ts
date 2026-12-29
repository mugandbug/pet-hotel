type Pet = {
  name: string;
  meals: number;
};

const guests: Pet[] = [
  { name: "Biscuit", meals: 2 },
  { name: "Duchess", meals: 3 },
  { name: "Pickle", meals: 1 },
];

function countMeals(pets: Pet[]): number {
  let total = 0;
  for (const pet of pets) {
    total += pet.meals;
  }
  return total;
}

console.log("Welcome to the Pet Hotel!");

for (const pet of guests) {
  console.log(`Meals for ${pet.name}: ${pet.meals}`);
}

console.log(`Meals to cook: ${countMeals(guests)}`);
