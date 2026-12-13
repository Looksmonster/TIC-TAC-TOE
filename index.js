document.addEventListener('DOMContentLoaded', () =>{
const board = Array(9).fill("");
const cells = document.getElementById("cell");
let currentPlayer = "X";

    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            if (cell.textContent !== "") return;

            cell.textContent = currentPlayer;

            currentPlayer = currentPlayer === "X" ? "O" : "X";
        });
    });
})
