 function startGame() {var secreteNum = Math.floor(Math.random() * 10) + 1;

var userGuess = prompt("Guessed and enter  a number between 1 and 10");

while (userGuess) {
    if (userGuess == secreteNum) {
        alert("Congratulations! You guessed the correct number: " + secreteNum);
    }
  else{
        alert("Guessed and enter  a number invalid! Please try again.");
    }
    i++;
    
     }}