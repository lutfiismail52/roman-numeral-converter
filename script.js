const userInput = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const userOutput = document.getElementById("output");
const romanNumerals = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

userOutput.style.display = "none";

// Roman numeral converter function
const romanNumeralCoverter = () => {
  let userInputValue = userInput.value;
  let result = "";

  // Check validation input
  if (userInputValue === "") {
    userOutput.textContent = "Please enter a valid number";
    return;
  } else if (userInputValue < 1) {
    userOutput.textContent = "Please enter a number greater than or equal to 1";
    return;
  } else if (userInputValue >= 4000) {
    userOutput.textContent = "Please enter a number less than or equal to 3999";
    return;
  }

  romanNumerals.forEach((element, index) => {
    const [value, symbol] = romanNumerals[index];

    // Melakukan pengurangan berulang kali (Greedy Approach)
    while (userInputValue >= value) {
      result += symbol;
      userInputValue -= value;
    }
  });
  userOutput.textContent = result;

  userOutput.style.display = "block";
};

// Call romanNumeralConverter function when user press Enter button
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    romanNumeralCoverter();
  }
});

// Call romanNumeralConverter function when user click Convert button
convertBtn.addEventListener("click", romanNumeralCoverter);
