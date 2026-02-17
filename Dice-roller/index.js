let diceCountInput = document.getElementById('diceCount');
let rollButton = document.getElementById('rollButton');
let resultText = document.getElementById('result');
let diceImagesDiv = document.getElementById('diceImages');

rollButton.addEventListener('click', () => {
    let count = parseInt(diceCountInput.value);
    
    if (isNaN(count) || count < 1) {
        resultText.textContent = 'Please enter a valid number.';
        return;
    }

    let rolls = [];
    let images = [];

    for (let i = 0; i < count; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        rolls.push(value);
        images.push(`<img src="D:/semseter8_6A/Software study for project/Dice-roller/Images/${value}.png" alt="Dice ${value}">`);
    }

    resultText.textContent = `Total Score: ${rolls.reduce((a, b) => a + b, 0)}`;
    
    diceImagesDiv.innerHTML = images.join('');
});