let input79 = prompt("Câu 79: Nhập vào một chuỗi kiểm tra Palindrome");

let arr = input79.split("").reverse();

let stringDaoNguoc = arr.join("");

if(input79 === stringDaoNguoc){
    alert("Đây là Palindrome");
}else{
    alert("Đây không phải Palindrome");
}