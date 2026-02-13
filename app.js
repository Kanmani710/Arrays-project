function getArray(){
    input=document.getElementById("array").value;
   return input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
}

function displayResult(result){
   document.getElementById("output").textContent= `Result: ${result}`;
}
function even(){
   const num=getArray();
   const evenNumbers=numbers.filter(num => num%2===0);
   displayResult(evenNumbers.join(', '));
}

function odd(){
   const num=getArray();
   const oddNumbers=num.filter(num => num%2!==0);
   displayResult(oddNumbers.join(', '));
}
function max() {
   const num = getArray();
   const maxNumber = Math.max(...num);
   displayResult(maxNumber);
}

function min() {
   const num = getArray();
   const minNumber = Math.min(...num);
   displayResult(minNumber);
}

function rev() {
   const num = getArray();
   const reversedNumbers = numb.reverse();
   displayResult(reversedNumbers.join(', '));
}