type Kind = "dog" | "cat" | "parrot" | "dragon";

type Pet = {
  name: string;
  kind: Kind;
  meals: number;
};

const food: Record<Kind, string> = {
  dog: "chicken",
  cat: "fish",
  parrot: "seeds",
  dragon: "hot chillies",
};

const guests: Pet[] = [
  { name: "Biscuit", kind: "dog", meals: 2 },
  { name: "Duchess", kind: "cat", meals: 3 },
  { name: "Pickle", kind: "parrot", meals: 1 },
  { name: "Toast", kind: "dragon", meals: 9 },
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
  console.log(`${pet.name}: ${pet.meals} x ${food[pet.kind]}`);
}

console.log(`Meals to cook: ${countMeals(guests)}`);
