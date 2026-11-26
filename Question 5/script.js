
let position = 1;

let snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2
};

let ladders = {
    4: 25,
    13: 46,
    33: 49,
    50: 69
};

// Create board
let board = document.getElementById("board");

for (let i = 100; i >= 1; i--) {

    let cell = document.createElement("div");

    cell.className = "cell";
    cell.id = "cell" + i;
    cell.innerText = i;

    if (snakes[i]) {
        cell.classList.add("snake");
    }

    if (ladders[i]) {
        cell.classList.add("ladder");
    }

    board.appendChild(cell);
}

// Show player
function showPlayer() {

    document.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("player");
    });

    document.getElementById("cell" + position)
        .classList.add("player");

    document.getElementById("position").innerText = position;
}

// Roll dice
function rollDice() {

    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").innerText = dice;

    if (position + dice > 100) {
        document.getElementById("message").innerText =
            "Need exact number to win!";
        return;
    }

    position = position + dice;

    // Check snake
    if (snakes[position]) {
        position = snakes[position];

        document.getElementById("message").innerText =
            "Oh no! Snake bites you!";
    }

    // Check ladder
    else if (ladders[position]) {
        position = ladders[position];

        document.getElementById("message").innerText =
            "Great! You climbed a ladder!";
    }

    else {
        document.getElementById("message").innerText =
            "Keep Playing!";
    }

    showPlayer();

    // Check winner
    if (position === 100) {
        document.getElementById("message").innerText =
            "Congratulations! You Win!";
    }
}

// Start game
showPlayer();
