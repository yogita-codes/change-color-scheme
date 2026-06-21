const game = document.querySelector("form")
let rnum = parseInt(Math.random()*100)+1;
let NoOfGuesses = 10


let text = document.querySelector("#text")
let prenum = document.querySelector("#prenum")
let remaining = document.querySelector("#remaining")
const startOver = document.getElementById("game")

function endgame(){
    document.querySelector("#num").disabled = true
    document.querySelector("button").disabled = true;
    text.innerHTML = `<br>GAME OVER. The number was ${rnum}`
}
function newgame(){
    rnum = Math.floor(Math.random()*100)+1;
    NoOfGuesses = 10;

    document.querySelector("#num").value = "";

    text.innerHTML = "";
    prenum.innerHTML = "";
    remaining.innerHTML = "remaining guess : 10";

    document.querySelector("#num").disabled = false;
    document.querySelector("button").disabled = false;
}

game.addEventListener("submit",(e)=>{
    e.preventDefault()
    let num = parseInt(document.querySelector("#num").value)
    if(num <=0 || num>100 || isNaN(num)){
        text.innerHTML="please enter a valid number"
    }
    else if (rnum==num){
        NoOfGuesses--;
        text.innerHTML=`YAY!!!! 🎉 You guessed it right in ${10 - NoOfGuesses} guesses`
        prenum.innerHTML = ""
        remaining.innerHTML = ""
    }
    else{
        NoOfGuesses--;
        if(num>rnum){
            text.innerHTML="guess lower number"
            prenum.innerHTML = `previous guess : ${num}`
            remaining.innerHTML = `remaining guess : ${NoOfGuesses}`
        }
        else{
            text.innerHTML="guess higher number"
            prenum.innerHTML = `previous guess : ${num}`
            remaining.innerHTML = `remaining guess : ${NoOfGuesses}`
        }
        
    }
    if(NoOfGuesses==0){
        endgame()
        newgame()
    }

})
const end = document.getElementById("end")
end.addEventListener("click",endgame)
const New = document.getElementById("new")
New.addEventListener("click",newgame)
