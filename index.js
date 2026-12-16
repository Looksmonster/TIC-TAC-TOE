document.addEventListener("DOMContentLoaded", function () {
    const board = Array(9).fill("");
    const cells = document.querySelectorAll(".cell");
    const resetButton = document.getElementById("reset")

    const scoreXElement = document.getElementById("scoreX");
    const scoreOElement = document.getElementById("scoreO");
    const scoreDrawElement = document.getElementById("draw");

    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // строки
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // столбцы
        [0, 4, 8], [2, 4, 6],            // диагонали
    ];

    let currentPlayer = "X";
    let gameOver = false;

    let scoreX = 0;
    let scoreO = 0;
    let scoreDraw = 0;


    cells.forEach(function (cell, index) {
        cell.addEventListener("click", function () {
            if (board[index] !== "" || gameOver) {
                return;
            }

            cell.dataset.mark = currentPlayer;
            board[index] = currentPlayer;

            const hasWon = winningCombinations.some(function (combination) {
                return combination.every(function (position) {
                    return board[position] === currentPlayer;
                });
            });

            if (hasWon) {
                gameOver = true;

                if (currentPlayer === "X") {
                    scoreX++;
                    scoreXElement.textContent = scoreX;
                } else {
                    scoreO++;
                    scoreOElement.textContent = scoreO;
                }

                return;
            }

            const isDraw = board.every(function (cellValue) {
                return cellValue !== "";
            });

            if (isDraw) {
                gameOver = true;
                scoreDraw++;
                scoreDrawElement.textContent = scoreDraw;
                return;
            }

            currentPlayer = currentPlayer === "X" ? "O" : "X";
        });
    });

    resetButton.addEventListener("click", function () {
        for (let index = 0; index < board.length; index++) {
            board[index] = "";
            delete cells[index].dataset.mark;
        }

        currentPlayer = "X";
        gameOver = false;
    });
});