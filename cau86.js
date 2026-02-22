let arr = [];

let input = prompt("Hãy nhập vào 1 dãy số cách nhau bởi dấu phẩy");

arr = input.split(",");

for(let i = 0 ; i< arr.length ; i++){
    arr[i] = Number(arr[i]);
}

let minNumber = arr[0];

for(let i = 1 ; i< arr.length ; i++){
    if(arr[i] < minNumber){
        minNumber = arr[i];
    }
}

alert(`Số nhỏ nhất của mảng là: ${minNumber}`);