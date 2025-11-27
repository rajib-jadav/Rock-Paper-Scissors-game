let userScore = 0;
let campScore = 0;

// select all query
const Choices = document.querySelectorAll(".choice");
// get excess msg document object 
const msg = document.querySelector("#msg");
// excess score update
const userScorePara = document.querySelector("#userScore");
const campScorePara = document.querySelector("#campScore");


const genCompChoice = () => {
    // all choice store in array
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

// draw function print game draw
const drawGame = () => {
    msg.innerText = "Game was draw! Play again.";
    msg.style.backgroundColor = "#090533c9";
    msg.style.color = "#ffffffff";
}

//show Winner function
const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`; 
        msg.style.backgroundColor = "#258f05ff";
        msg.style.color = "#ffffffff";
    } else {
        campScore++;
        campScorePara.innerText = campScore;
        msg.innerText = `You lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#b11b11ff";
        msg.style.color = "#ffffffff";
    }
}

const playGame = (userChoice) => {

    // gen computer choices
    const compChoice = genCompChoice();

    if(userChoice === compChoice) {
        //Draw Game
        drawGame();
    } else {
        let userWin = true;

        if(userChoice === "rock") {
            // scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            // rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
}

// user choices
Choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
});


