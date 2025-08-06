const fruits = ["Apple", "Mango", "Banana", "Grapes"];

const showFruits = () => {
  const listElement = document.getElementById("fruitList");
  listElement.innerHTML = "";

  for (let i = 0; i < fruits.length; i++) {
    const li = document.createElement("li");
    li.textContent = fruits[i];
    listElement.appendChild(li);
  }
};

const fruits2 = ["Apple", "Mango", "Avocado", "Banana", "Apricot"];

function countA() {
  let count = 0;
  for (let i = 0; i < fruits2.length; i++) {
    if (fruits2[i].charAt(0).toLowerCase() === "a") {
      count++;
    }
  }
  document.getElementById("resultA").textContent = `Total A items: ${count}`;
}

function findLargest() {
  const input = document.getElementById("numberInput").value;
  const parts = input.split(",");
  let max = -Infinity;

  for (let i = 0; i < parts.length; i++) {
    const num = parseFloat(parts[i]);
    if (!isNaN(num) && num > max) {
      max = num;
    }
  }

  document.getElementById("resultMax").textContent = `Max: ${max}`;
}

const names = ["Ali", "Fardeen", "Sana", "Hassan", "Zoya", "Zeeshan"];

function showLongNames() {
  let result = "";
  for (let i = 0; i < names.length; i++) {
    if (names[i].length > 5) {
      result += names[i] + "<br>";
    }
  }
  document.getElementById("resultNames").innerHTML = result;
}

const names5 = ["Ali", "Fardeen", "Sana", "Usman", "Laiba"];

function searchName() {
  const input = document.getElementById("nameInput").value.toLowerCase();
  let found = false;

  for (let i = 0; i < names5.length; i++) {
    if (names5[i].toLowerCase() === input) {
      found = true;
      break;
    }
  }

  const result = document.getElementById("resultSearch");
  result.textContent = found ? "✅ Name found!" : "❌ Name not found!";
}
