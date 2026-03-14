let minNum = 1;
let maxNum = 100;
let maxAttempts = 7;

let ans = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;

let container = document.getElementById("guessContainer");
let lblMesg = document.getElementById("lblMesg");
let btnSubmit = document.getElementById("btnSubmit");
let attemptInfo = document.getElementById("attemptInfo");

btnSubmit.onclick = function(){

let inputs = document.querySelectorAll(".guessBox");
let currentInput = inputs[inputs.length-1];

let guessNum = Number(currentInput.value);

if(isNaN(guessNum) || guessNum < minNum || guessNum > maxNum){
lblMesg.textContent = `Enter number between ${minNum} and ${maxNum}`;
return;
}

attempts++;

currentInput.disabled = true;

if(guessNum < ans){
lblMesg.textContent = "Too Low ⬇";
currentInput.classList.add("low");
}
else if(guessNum > ans){
lblMesg.textContent = "Too High ⬆";
currentInput.classList.add("high");
}
else{
lblMesg.textContent = `🎉 Correct! You guessed in ${attempts} attempts`;
currentInput.classList.add("correct");
btnSubmit.disabled = true;
attemptInfo.textContent="";

return;
}

attemptInfo.textContent = `Attempt ${attempts} of ${maxAttempts}`;

if(attempts >= maxAttempts){
lblMesg.textContent = `❌ Attempts Over! Number was ${ans}`;
btnSubmit.disabled = true;
return;
}

let newInput = document.createElement("input");
newInput.type="text";
newInput.className="guessBox";

container.appendChild(newInput);

};