const board=document.querySelector(".board");
const player1_score=document.querySelector('#count-x');
const player2_score=document.querySelector('#count-o');
const player_alert=document.querySelector('#heading');
const start_button=document.querySelector('.btn-start');
const modal=document.querySelector('.modal');
const winner_txt=document.querySelector('.modal .showing-winner h3');

let currentPlayer="X";
let winner=false;
let player1Score=0;
let player2Score=0;
const blocks=[]

for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
        const block=document.createElement('div')
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${i}-${j}`]=block;
    }
}

function check(current,row,col){
    let checkRow=true;
    let checkCol=true;
    let diagonal=false;

    const player=current.innerText
    //rows
    for(let j=0;j<3;j++){
        if(blocks[`${row}-${j}`].innerText!==player){
            checkRow=false;
            break;
        }
    }
    //cols
    for(let i=0;i<3;i++){
        if(blocks[`${i}-${col}`].innerText!==player){
            checkCol=false;
            break;
        }
    }

    if (row === col) {
        diagonal = true;
        for (let i = 0; i < 3; i++) {
            if (blocks[`${i}-${i}`].innerText !== player) {
                diagonal = false;
                break;
            }
        }
    }

    // Check anti-diagonal
    if (row + col === 2) {
        if (
            blocks['0-2'].innerText === player &&
            blocks['1-1'].innerText === player &&
            blocks['2-0'].innerText === player
        ) {
            diagonal = true;
        }
    }
    return checkRow || checkCol || diagonal
    
}

function win_popup(){
    winner_txt.innerText=currentPlayer==='O'?'player 1 win':'player 2 win';
}

function player_turn(){  
    player_alert.classList.remove('x-player','o-player');
    player_alert.innerText=(currentPlayer==='X')?"player 1 turn":"player 2 turn";
    if(currentPlayer==='X'){
        player_alert.classList.add('x-player');
    }else{
        player_alert.classList.add('o-player');
    }
}

function turn(block){
    block.classList.remove('x-player','o-player');
    if(block.innerText!==""){
        return false
    }
    block.innerText=currentPlayer;
    if(currentPlayer=='X'){
        block.classList.add('x-player');
    }else{
        block.classList.add('o-player');
    }
    currentPlayer=(currentPlayer==="X")?"O":"X";
    return true
}

function updateScore(){
    if(currentPlayer==='X'){
        player2Score+=1;
    }else{
        player1Score+=1;
    }
    player1
    player1_score.innerText=player1Score;
    player2_score.innerText=player2Score;
    
}

function message(){
    modal.style.display="flex"; 
    winner_txt.innerText=(currentPlayer==='X')?`Player 2 win`:'Player 1 win';

}

function restart(){
    for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
        blocks[`${i}-${j}`].innerText="";
    }
    currentPlayer='X';
}
}


player_turn();
for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
        blocks[`${i}-${j}`].addEventListener('click',()=>{
            if (turn(blocks[`${i}-${j}`])===true){
                winner=check(blocks[`${i}-${j}`],i,j);
                if(winner===true){
                    setTimeout(() => {
                        win_popup();   
                        updateScore();
                        message();
                        restart();
                    }, 0);
                }else{
                    player_turn();
                }
            }
        });  
    }
}

start_button.addEventListener('click',()=>{
    modal.style.display="none";
})