document.addEventListener('DOMContentLoaded', () =>{
const board = Array(9).fill("");
const cells = document.querySelectorAll(".cell");
const winningCombinations =[
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8]
    [0, 4, 8], [3, 4, 6],
    ];
let currentPlayer = "X";
let win = false;

    cells.forEach((cell, index) => {
        cell.addEventListener("click", () => {
            if (cell.textContent !== "" || win) return;

            cell.textContent = currentPlayer;

            currentPlayer = currentPlayer === "X" ? "O" : "X";
        });
    });
})
