const csv = require("csv-parser");
const fs = require("fs");
const results = [];
const readline = require("readline");

const cardSuitsArray = ["Joker", "Clubs", "Spades", "Diamonds", "Hearts"];
const animalsSuitsArray = ["Lion", "Fox", "Parrot", "Seal", "Snake"];
const fruitsSuitsArray = ["Apple", "Bananas", "Mango", "Papaya", "Watermelon"];

let NumberOfTrueAnimal = 0;
let NumberOfTrueCard = 0;
let NumberofTrueFruit = 0;

let NumberOfAnimal = 0;
let NumberOfCard = 0;
let NumberofFruit = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function roundUpToOneDecimal(num) {
  const multiplied = num * 10;

  const ceiled = Math.ceil(multiplied);

  const result = ceiled / 10;

  return result;
}

const getPercentage = (card, animal, fruit) => {
  console.log(`${card}, ${animal}, ${fruit}`);

  fs.createReadStream("prediction.csv")
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", () => {
      //   console.log(results);
      results.map((entry) => {
        // console.log(entry);

        if (entry.Result === "True") {
          if (entry.CardSuit === card) {
            NumberOfTrueCard += 1;
            NumberOfCard += 1;
          }
          if (entry.AnimalName === animal) {
            NumberOfTrueAnimal += 1;
            NumberOfAnimal += 1;
          }
          if (entry.Fruit === fruit) {
            NumberofTrueFruit += 1;
            NumberofFruit += 1;
          }
        } else {
          if (entry.CardSuit === card) {
            NumberOfCard += 1;
          }
          if (entry.AnimalName === animal) {
            NumberOfAnimal += 1;
          }
          if (entry.Fruit === fruit) {
            NumberofFruit += 1;
          }
        }
      });
      let sum =
        ((NumberOfTrueCard / NumberOfCard +
          NumberOfTrueAnimal / NumberOfAnimal +
          NumberofTrueFruit / NumberofFruit) /
          3) *
        100;

      console.log(
        "Percentage to win the Boss: ",
        roundUpToOneDecimal(sum),
        "%",
      );
    });
};

rl.question("what is the card suit: ", function (cardSuitInserted) {
  if (!cardSuitsArray.includes(cardSuitInserted)) {
    console.log("invalid card suit");
    rl.close();
  } else {
    rl.question("what is the animal: ", function (animalInserted) {
      if (!animalsSuitsArray.includes(animalInserted)) {
        console.log("invalid animal");
        rl.close();
      } else {
        rl.question("what is the fruit: ", function (fruitInserted) {
          if (!fruitsSuitsArray.includes(fruitInserted)) {
            console.log("invalid fruit");
            rl.close();
          } else {
            getPercentage(cardSuitInserted, animalInserted, fruitInserted);

            rl.close();
          }
        });
      }
    });
  }
});
