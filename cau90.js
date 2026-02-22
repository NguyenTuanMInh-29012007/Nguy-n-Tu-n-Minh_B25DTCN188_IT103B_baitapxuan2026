let input = prompt("Nhập các chuỗi được cách nhau bởi dấu PHẨY");

let arr = input.split(",");

for(let i = arr.length - 1 ; i>=0; i--){
    console.log(arr[i]);
    
}