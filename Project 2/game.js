let computerChoice;

function generateComputerChoice(){
    let randomNumber = Math.random() * 3;


if (randomNumber < 1) {
    computerChoice = 'Rock';
} else if (randomNumber < 2) {
    computerChoice = 'Paper';
} else {
    computerChoice = 'Scissors';
}
}



let Score ={
    win:0,
    lost:0,    tie:0,
}