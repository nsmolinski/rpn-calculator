const OPERATORS = ['+', '*', '-', '/']

const evaluateRpnResult = (string) => {
    const values = string.split(" ")
    const result = values.reduce((acc, curr) => {
        if(OPERATORS.includes(curr)){
            let resultToMerge = 0
            const b = Number(acc.pop())
            const a = Number(acc.pop())
            switch(curr){
                case '+':
                    acc.push(a+b)
                    break
                case '*':
                    acc.push(a*b)
                    break
                case '-':
                    acc.push(a-b)
                    break
                case '/':
                    acc.push(a/b)
                    break
            }
            
        }
        else{
            acc.push(curr)
        }
        return acc
    }, [])
    return result[0]
}


const calculate = () => {
    const input = document.getElementById("input").value;
    const result = evaluateRpnResult(input);
    document.getElementById("output").classList.remove("small")
    if (isNaN(result)) {
        document.getElementById("output").textContent = "Invalid RPN";
    } else {
        document.getElementById("output").textContent = result;
    }
    
}
document.getElementById("output").textContent = "Click calculate to see the result"
document.getElementById("output").classList.add("small")

const input = document.getElementById("input");
const button = document.getElementById("calcBtn");

input.addEventListener("input", () => {
    if (input.value.trim() === "") {
        button.disabled = true;
    } else {
        button.disabled = false;
    }
});