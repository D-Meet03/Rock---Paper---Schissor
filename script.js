
let choices = document.querySelectorAll(".choice");
let userChoices=document.querySelector("#userChoice");
let compChoices=document.querySelector("#compChoice");
let msg = document.querySelector("#msg");
let userChoicesVal = 0;
let compChoicesVal = 0;

const gameDraw = () =>{
    console.log("game was draw");
    msg.innerText ="Game Was Draw,Play Again";
    msg.style.backgroundColor ="blue";
}

const showWinner=(isWinner,userValue,compGenNum) =>{
   if(isWinner){
    userChoicesVal++;
    userChoices.innerText = userChoicesVal;
    msg.style.backgroundColor ="Green";
    msg.innerText = `Congradulaton User Beats The Computer `;
   }
   else{
    compChoicesVal++;
    compChoices.innerText = compChoicesVal;
    msg.style.backgroundColor="red";
    msg.innerText=`Bad Luck!You Are Lose`;
   }
}
const playgame = (userValue) => {
    console.log("User Value Is ",userValue);
    const compGenNum = genCompNum();
    console.log("Computer Value Is ",compGenNum);

    if(userValue === compGenNum){
        gameDraw();
    }
    else{
        let isWinner =true;
        if(userValue === "rock"){ //paper,schisser
            isWinner = compGenNum === "paper" ? false : true;
        }
        else if(userValue === "paper"){//rock,schisser
            isWinner=compGenNum === "rock"? true : false;
        }
        else{
            isWinner=compGenNum === "rock"? false : true;
        }
            showWinner(isWinner,userValue,compGenNum);
        }
    }

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        let userValue=choice.getAttribute("id");
        console.log(userValue);
        playgame(userValue);
    })
})

const genCompNum = () =>{
    let option=["rock","paper","scissor"];
    let idx = Math.floor(Math.random() * 3);
    return option[idx];
}