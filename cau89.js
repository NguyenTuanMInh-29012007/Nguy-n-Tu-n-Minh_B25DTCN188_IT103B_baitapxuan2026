let input = +prompt("Nhập vào một số");

while(isNaN(input) || input < 2 || !Number.isInteger(input)){
    input = +prompt("Nhập không hợp lệ! Vui lòng nhập lại!");
}

let isPrime = true;

for(let i= 2; i<= Math.sqrt(input); i++){
    if(input % i === 0 ){
        isPrime = false;
        break;
    }
}

if(isPrime){
    alert(`${input} là số nguyên tố`);
}else{
    alert(`${input} KHÔNG phải số nguyên tố`);
}
