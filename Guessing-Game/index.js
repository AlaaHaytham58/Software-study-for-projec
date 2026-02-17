const min=1;
const max=100;
const randomNumber=Math.floor(Math.random()*(max-min+1))+min;
let attempts=0;
let guess;
let running=true;
while(running){
    guess=window.prompt(`Guess a number between ${min} and ${max}:`);
    guess=Number(guess);
    attempts++;
    if(guess==randomNumber){
        alert(`Congratulations! You guessed the number ${randomNumber} in ${attempts} attempts.`);
        running=false;
    }   else if(guess<randomNumber){
        alert("Too low! Try again.");
    } else if(guess>randomNumber){
        alert("Too high! Try again.");
    } else{
        alert("Invalid input! Please enter a number.");
    }   
}