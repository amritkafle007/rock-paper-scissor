
let compCount = 0, userCount = 0;
const gameResult = document.getElementById('result')

function computerChoice() {
  let choices = ['Rock', 'Paper', 'Scissors'];
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}




function playGame(usercho) {

  let userChoice = usercho.innerHTML;
  let compChoice = computerChoice();

  document.querySelector('.userimg').src = `${userChoice}.jpeg`
  document.querySelector('.computerimg').src = `${compChoice}.jpeg`
 
  if ((userChoice === 'Rock' && compChoice === 'Paper') ||
    (userChoice === 'Paper' && compChoice === 'Scissor') ||
    (userChoice === 'Scissor' && compChoice === 'Rock')) {
    return 'computer';
  }
  else if (compChoice === userChoice) {
    return 'tie';
  }
  else {
    return 'user';
  }
}

gamePlay = document.querySelectorAll('.options')
gamePlay.forEach((option) => {
  option.addEventListener("click", () => playRound(option));
});

function playRound(userOption) {
  if (compCount < 5 && userCount < 5) {
    let result = playGame(userOption)
    if (result === 'computer') {
      compCount++;
      document.querySelector('.compresult').innerHTML = `${compCount}`;
    }
    else if (result === 'user') {
      userCount++;
      document.querySelector('.userresult').innerHTML = `${userCount}`;
    }
    
    if (compCount >= 5 || userCount >= 5) {
      gameResult.innerHTML = compCount > userCount ? `Computer won!! Computer Score - ${compCount}` :
        `User won !! User score - ${userCount}`;
    }
  }
}

