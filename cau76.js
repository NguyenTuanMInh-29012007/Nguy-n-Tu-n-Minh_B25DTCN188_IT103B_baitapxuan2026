// Câu 76 
let arr = [];
let input76 = prompt("Nhập vào chuỗi số được cách nhau bởi dấu Phẩy");

arr = input76.split(",");

for(let i = 0; i< arr.length; i++){
    arr[i] = Number(arr[i]);
}

let maxNumber = arr[0];

for(let i = 1; i< arr.length ; i++){
    if(arr[i] > maxNumber){
        maxNumber = arr[i];
    }
}

console.log(`Câu 76: Số lớn nhất trong mảng là: ${maxNumber}`);


