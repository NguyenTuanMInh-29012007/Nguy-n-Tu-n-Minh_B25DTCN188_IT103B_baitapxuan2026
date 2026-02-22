//Câu 70
let input = prompt("(Câu 70) Nhập vào một chuỗi các ký tự");

let arr = [];

arr = input.split("");
console.log("Câu 70 - có mảng: ",arr);


//Câu 71
let arrSecond = ["Chiến", "Long"];

let newArr =  arr.concat(arrSecond);
alert("mảng (câu 71) đã được nối thành công");
console.log("Câu 71 - Mảng khi được nối bằng (concat) :", newArr);


//Câu 72
let inputNumber = +prompt("(câu 72) Nhập vào 1 số tự nhiên để kiểm tra có chia hết cho 3 hay không!");
if(inputNumber % 3 === 0){
    console.log(`Câu 72 - Số ${inputNumber} chia hết cho 3`);
    
}else{
    console.log(`Câu 72 - Số ${inputNumber} bạn vừa nhập không chia hết cho 3`);
    
}


//Câu 73
let number73 = +prompt("(câu 73) Nhập vào một số bất kì");

if(isNaN(number73)){
    alert("Số bạn vừa nhập cho câu 73 không hợp lệ");
    console.log(`câu73 Bạn vừa nhập ${number73} không hợp lệ!`);
    
}else{
    let abs = Math.abs(number73);
    console.log(`Câu 73 Giá trị tuyệt đối của ${number73} là ${abs}`);
    
}

// Câu 74
let number74 = +prompt("(Câu 74) Nhập vào một số tự nhiên");
if(isNaN(number74) && number74 >= 0 && !Number.isInteger(number74)){
    console.log(`(Câu 74) Số ${number74} là số tự nhiên`);
    
}else{
    console.log(`Câu 74: số ${number74} KHÔNG phải là số tự nhiên`);
}


//Câu 75
let number75Arr = [];

let numbers75 = prompt("(câu 75) Nhập các dãy số để thêm vào mảng được phân cách bởi dấu Phẩy");

number75Arr = numbers75.split(",");

let result = number75Arr.filter(num => num > 50);

console.log(`Câu 75 các phần tử lớn hơn 50 trong mảng là: ${result}`);

