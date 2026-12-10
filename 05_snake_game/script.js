const board=document.querySelector('.board');
const startButton=document.querySelector('.btn-start');
const restartButton=document.querySelector('.btn-restart')
const modal=document.querySelector('.modal');
const gameStartModal=document.querySelector('.start-game');
const gameOverModal=document.querySelector('.game-over');

const highScoreElement=document.querySelector('#high-score');
const scoreElement=document.querySelector('#score');
const timeElement=document.querySelector('#time');
 
let highscore=localStorage.getItem("highScore") || 0;
let score=0;
let time=`00-00`;


const blockHeight=50;
const blockWidth=50; 
const cols=Math.floor(board.clientWidth/blockWidth);
const rows=Math.floor(board.clientHeight/blockHeight);
let intervalId=null;
let timerIntervalId=null;
let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}; 

const blocks=[]
const snake=[{x:1,y:3}]
let direction='right';

for(let i=0;i<rows;i++){
    for(let j=0;j<cols;j++){
        const block=document.createElement('div')
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${i}-${j}`]=block; 
    }
}

function render(){
    let head=null;
    blocks[`${food.x}-${food.y}`].classList.add('food');
    if (direction==="left"){
        head={x:snake[0].x,y:snake[0].y-1};
    }else if(direction==='right'){
        head={x:snake[0].x,y:snake[0].y+1};
    }else if(direction==='down'){
        head={x:snake[0].x+1,y:snake[0].y};
    }else  if (direction=='up'){
        head={x:snake[0].x-1,y:snake[0].y};
    }
    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols){
        clearInterval(intervalId);
        modal.style.display="flex";
        gameStartModal.style.display="none";
        gameOverModal.style.display="flex";
        highscore=localStorage.getItem()
        return
    }
    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snake.unshift(head);
        score+=1;
        scoreElement.innerText=score;
    }
    
    if(score>highscore){
        highscore=score;
        localStorage.setItem("highScore",highscore.toString())
        console.log(localStorage.getItem("highScore"));
    }

    highScoreElement.innerHTML=highscore;
    snake.forEach(segement=>{
        blocks[`${segement.x}-${segement.y}`].classList.remove('fill');
    })
    snake.unshift(head);
    snake.pop();
    snake.forEach(segement=>{
        blocks[`${segement.x}-${segement.y}`].classList.add('fill');
    })
};

function restartGame(){
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segement=>{
        blocks[`${segement.x}-${segement.y}`].classList.remove("fill");
    });
    direction="right"; 
    modal.style.display="none";
    snake.length = 0;
    snake.push({ x: 1, y: 3 });
    score=0;
    time=`00-00`;
    scoreElement.innerText=score;
    timeElement
    food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
    intervalId=setInterval(()=>{
        render();
    },300);
   
};

startButton.addEventListener("click",()=>{
    modal.style.display="none";
    intervalId=setInterval(()=>{
        render();
    },300);
    timerIntervalId=setInterval(()=>{
        let [min,sec]=time.split("-").map(Number);
        if(sec==59){
            min+=1;
            sec=0;
        }else{
            sec+=1;
        }
        time=`${min}-${sec}`
        timeElement.innerText=time;
    },1000);
})

restartButton.addEventListener("click",restartGame);

addEventListener("keydown",(event)=>{
    if(event.key==="ArrowUp"){
        direction="up";
    }else if(event.key==="ArrowRight"){
        direction='right';
    }else if(event.key==="ArrowDown"){
        direction='down';
    }else if(event.key==='ArrowLeft'){
        direction='left';
    };
})
