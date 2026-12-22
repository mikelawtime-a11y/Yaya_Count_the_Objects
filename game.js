
const pictures = [
    // Fruits and vegetables
    "🍎", "🍐", "🍊", "🍋", "🍌",
    "🍉", "🍇", "🍓", "🍒", "🍑",
    "🍍", "🥝", "🥭", "🥕", "🍅",

    // Animals
    "🐰", "🐱", "🐶", "🐭", "🐹",
    "🦊", "🐻", "🐼", "🐨", "🐯",
    "🦁", "🐮", "🐷", "🐸", "🐵",
    "🐘", "🦒", "🦓", "🐥", "🦆",
    "🐟", "🐢", "🐬", "🐙", "🦋",

    // Toys and objects
    "🎈", "🎁", "🧸", "🪁", "⚽",
    "🏀", "🚗", "🚕", "🚌", "🚲",
    "🚀", "✈️", "🚂", "🚁", "🚢",

    // Nature and food
    "⭐", "🌙", "☀️", "🌈", "🌻",
    "🌷", "🌸", "🌳", "🍀", "🍄",
    "🍦", "🍰", "🍩", "🍪", "🍕"
];

let count = 0;
let score = 0;
let locked = false;
let nextRoundTimer;

const objects = document.getElementById("objects");
const answers = document.getElementById("answers");
const message = document.getElementById("message");

function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function newGame() {
    locked = false;

    const numbers = Array.from(
        { length: 10 }, (_, i) => i + 1
    );

    count = randomItem(numbers.filter(n => n !== count));

    const picture = randomItem(pictures);

    objects.innerHTML = "";

    for (let i = 0; i < count; i++) {
        const item = document.createElement("span");
        item.className = "object";
        item.textContent = picture;
        objects.appendChild(item);
    }

    let choices = count === 1
        ? [1, 2, 3]
        : count === 10
            ? [8, 9, 10]
            : [count - 1, count, count + 1];

    // Shuffle the three answers.
    for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choices[i], choices[j]] = [choices[j], choices[i]];
    }

    answers.innerHTML = "";
    message.textContent = "Count the objects!";

    choices.forEach(number => {
        const button = document.createElement("button");
        button.textContent = number;

        button.onclick = () => checkAnswer(number, button);

        answers.appendChild(button);
    });
}

function checkAnswer(number, button) {
    if (locked) return;

    if (number === count) {
        locked = true;
        score++;

        document.getElementById("score").textContent = score;

        button.classList.add("correct");

        message.textContent = "🌟 Great job!";

        // Display the reward portrait.
        const photo = document.createElement("img");

        photo.src = "portrait.jpg";
        photo.className = "reward-photo";
        photo.alt = "Well done!";

        objects.innerHTML = "";
        objects.appendChild(photo);

        // Automatically start the next round after 3 seconds.
        nextRoundTimer = setTimeout(newGame, 3000);

    } else {
        button.classList.add("wrong");
        message.textContent = "Try again! 😊";
    }
}

// Skip the reward waiting time.
function skipReward(event) {
    if (!locked) return;

    event.preventDefault();
    event.stopPropagation();

    clearTimeout(nextRoundTimer);

    newGame();
}

// Mouse click and touchscreen tap.
document.addEventListener("click", skipReward, true);

// Any keyboard key.
document.addEventListener("keydown", skipReward, true);

// Start the game.
newGame();
