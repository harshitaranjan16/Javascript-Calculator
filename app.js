let buttons = document.querySelectorAll('.btn');
let display = document.getElementById('display');
let current='';
let result=false;
const isOperator = (char) => ['+' , '-','*','/'].includes(char);

buttons.forEach(button => {
  button.addEventListener('click', () => {

    const value= button.dataset.value;

    if(value === 'AC'){
        current = '';
        display.innerText=0;
        result = false;
        return;
    }
    else if(value === '='){
        try{
            current = eval(current).toString();
            display.innerText = current;
            result=true;
        } 
        catch{
            display.innerText='Error';
            current='';
            result=false;
        }
        return;
    }

    const lastchar = current.slice(-1);

    if (result) {
      if (isOperator(value)) {
        result = false;
      } else {
        current = '';
        result = false;
      }
    }

    if(value ==='0' && current ==='0'){
        return;
    }

    if(current ==='0' && isOperator(value)){
        current = value;
        display.innerText = current;
        result = false;
    }

    if(value === '.'){
        let lastoperator = Math.max(
            current.lastIndexOf('+'),
            current.lastIndexOf('-'),
            current.lastIndexOf('*'),
            current.lastIndexOf('/')
        );

        let currentnumber = current.slice(lastoperator +1);
        if(currentnumber.includes('.')){
            return;
        }
    }

    if (isOperator(value)) {
      let i = current.length - 1;

      while (i >= 0 && isOperator(current[i])) {
        i--;
      }

      const trailingOps = current.slice(i + 1);
      if (!(value === '-' && trailingOps.length === 1 && trailingOps !== '-')) {
        current = current.slice(0, i + 1);
      }
    }

   
    current += value;
    display.innerText = current;
  });
});
