let arr = [];

let input = prompt("Nhập vào một chuỗi cách nhau bởi dấu PHẨY");

arr = input.split(",");

let arrPop = arr.pop();

alert(`Phần tử đã bị xóa là: ${arrPop}`);
alert(`Mảng còn lại sau khi loại bỏ phần tử cuối cùng là: ${arr}`);