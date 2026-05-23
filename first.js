let boxes= document.querySelectorAll('.box');
let reset= document.querySelector('#reset');
let newbtn=document.querySelector('#new-btn');
let msgcontainer=document.querySelector('.msg-container');
let msg=document.querySelector('#msg');
let playerbtn=document.querySelector('#player-btn');
let turno= true;

const winCombos=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame = () => {
    turno=true;
    enableBoxes();
    msgcontainer.classList.add('hide');
};
const resetPlayer = () => {
    declareplayer();
    turno=true;
    enableBoxes();
    msgcontainer.classList.add('hide');
};
playerbtn.addEventListener('click', resetPlayer);
newbtn.addEventListener('click', resetGame);
reset.addEventListener('click', resetGame);
const declareplayer = () => {
    player1 = prompt("Enter name of Player 1 (O):");
    player2 = prompt("Enter name of Player 2 (X):");
}
declareplayer();
boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turno) {
        box.innerText = "O";
            turno = false;
        } else {
            box.innerText = "X";
            turno = true;
        }
        box.disabled = true; 

        checkWinner();
    });
});
const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    })
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    })
};

const showWinner = (winner) => {
    msg.innerText =`Congratulations! Winner is ${winner}`;
    msgcontainer.classList.remove('hide');
    disableBoxes();
}
const checkWinner = () => {
    for (let combo of winCombos) {
        let p1=boxes[combo[0]].innerText,
            p2=boxes[combo[1]].innerText,
            p3=boxes[combo[2]].innerText;
        if (p1!="" && p2!="" && p3!="") {
            if (p1===p2 && p2===p3) {
                if(p1==="O") {
                    showWinner(player1);
                } else {
                    showWinner(player2);
                }
            }
        }
    }
};
