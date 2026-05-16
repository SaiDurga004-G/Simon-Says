let btns = ["pink","purple","orange","green"]
let gameSeq = []
let userSeq = []
let started = false;
let level = 0;
let highest = level;
let h3 = document.querySelector("h3")
document.addEventListener("keypress",function(){
    if (started == false){
        started = true;
        console.log("Game is Started")
        levelup();
    }
    
})

function levelup(){
    userSeq = []
    level++;
    h3.innerText = `Level : ${level}`

    // Whichbtn should be flased randomly
    // we get a random index 0-3
    let randomIdx = Math.floor(Math.random()*4)
    let randomColor = btns[randomIdx]

    let randomBtn = document.querySelector(`.${randomColor}`);

    gameSeq.push(randomColor)
    console.log(gameSeq)
    gameFlash(randomBtn);
}
// function for flashing a random button by game(bot)
function gameFlash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash")
    },250);
}

// Function for flashing a button clicked by user
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },250)
}


// adding event listers to all the btns
let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click", btnPressByUser);

}
// button pressed by user
function btnPressByUser(){
    let btn = this;
    userFlash(btn);
    let usercolor = btn.getAttribute("id")
    userSeq.push(usercolor)
    console.log(userSeq)
    checkSeq(userSeq.length-1);
}
// checking the sequesnce
function checkSeq(idx){
    if (userSeq[idx] == gameSeq[idx]){
        if (userSeq.length == gameSeq.length){
            setTimeout(levelup,1000);
            highestScore();
        }
    }else{
        h3.innerHTML = `Game Over! Your Score is  <b>${level-1} </b><br>
        <b>Press any key to restart again</b>`

        reset();
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = "white";
        },250);
    }
}
// highest score function
function highestScore(){
    if (highest < level){
        highest = level;
    }
    let highScore = document.querySelector(".high-score");
    highScore.innerHTML = `<b>Highest Score: </b> = ${highest}`
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0

}