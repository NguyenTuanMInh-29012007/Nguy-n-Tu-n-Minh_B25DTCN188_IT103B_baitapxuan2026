let numbers = [1, 2, 3, 4, 5];
alert(`Mảng cũ: ${numbers}`);

let newArr = [];

for(let i = 0; i<numbers.length; i++){
    numbers[i] + 20;
    newArr.push(numbers[i] + 20);
}

alert(`Mảng mới sau khi tăng 20 đơn vị: ${newArr}`);