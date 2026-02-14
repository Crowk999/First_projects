const message=document.querySelector("h1");
const status=document.querySelector("p");
const superBoard=document.querySelector(".superboard");
let currentPlayer= "X";
let activeStatus= null;

const boards= [];
const winner= Array(9).fill(null);

for(let a=0; a<9; a++){
    const board= document.createElement("div");
    board.classList.add("board");
    board.dataset.index= a;

    const cells = [];
    for(let b=0; b<9; b++){
        const cell=document.createElement("div");
        cell.classList.add("cell");
        let boardIndex = a;
        let cellIndex = b; 
        cell.addEventListener("click",()=> handleMove(boardIndex,cellIndex,cell));
        board.appendChild(cell);
        cells.push(cell);
    }
    boards.push({board, cells, index:a});
    superBoard.appendChild(board);
}

handleMove=(boardIndex, cellIndex, cell)=>{
    if(cell.textContent !=="") return;
    if (activeStatus !== null && boardIndex !== activeStatus && !isBoardWon(activeStatus)) {
        return;
    }
    cell.textContent= currentPlayer;
    checkMiniBoardWin(boardIndex);
    checkSuperBoardWin();

    activeStatus=cellIndex;
    if(isBoardFull(activeStatus) || isBoardWon(activeStatus)){
        activeStatus=null;
    }
    currentPlayer= currentPlayer==="X"?"X" : "O";
    status.textContent=`${currentPlayer} Turn  Now`;
    
}