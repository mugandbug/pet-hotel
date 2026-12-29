type Pet = {
  name: string;
  meals: number;
};

const guests: Pet[] = [
  { name: "Biscuit", meals: 2 },
  { name: "Duchess", meals: 3 },
  { name: "Pickle", meals: 1 },
];

console.log("Welcome to the Pet Hotel!");

for (const pet of guests) {
  console.log(`Meals for ${pet.name}: ${pet.meals}`);
}
