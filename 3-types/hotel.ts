type Pet = {
  name: string;
  meals: number;
};

console.log("Welcome to the Pet Hotel!");

const guest: Pet = { name: "Biscuit", meals: 2 };

console.log(`Meals for ${guest.name}: ${guest.meals}`);
