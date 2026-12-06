let number = Math.floor(Math.random() * 100) + 1;
let chances = 7;

function checkGuess() {
    let guess = document.getElementById("guess").value;
    let result = document.getElementById("result");

    if (guess == "") {
        result.innerText = "Please enter a number!";
    }
    else if (guess < 1 || guess > 100) {
        result.innerText = "Enter a number between 1 and 100!";
    }
    else {
        chances--;

        if (guess == number) {
            result.innerText = "Congratulations! You won!";
            document.getElementById("guess").disabled = true;
        }
        else if (chances == 0) {
            result.innerText = "Game Over! The number was " + number;
            document.getElementById("guess").disabled = true;
        }
        else if (guess < number) {
            result.innerText = "Too low! Try again.";
        }
        else {
            result.innerText = "Too high! Try again.";
        }

        document.getElementById("chances").innerText = "Chances left: " + chances;
    }
}

function restartGame() {
    number = Math.floor(Math.random() * 100) + 1;
    chances = 7;

    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
    document.getElementById("result").innerText = "";
    document.getElementById("chances").innerText = "Chances left: 7";
}
