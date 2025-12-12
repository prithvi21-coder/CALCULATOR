function calculate(){
    const num1 =parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementsById('num2').value);
    const operator=document.getElementById('operator').value;
    const resultDiv=document.getElementById('result');
    let result;

    if(isNaN(num1) || isNaN(num2)){
        resultDiv.textContent="Please enter numers";
        return;
    }
    switch(operator){
        case '+':
            result=num1+num2;
            break;
        case '-':
            result=num1-num2;
        case '/':
            if(num2===0){
                resultDiv.textContent="Cannot dicide ny xeroo";
                return;
                }
            result=num1/num2;
            break;
        default:
            resultDiv.textContent="Invalid operator"
            return;
        }
    resultDiv.textContent=`Result: ${result}`;
    
}