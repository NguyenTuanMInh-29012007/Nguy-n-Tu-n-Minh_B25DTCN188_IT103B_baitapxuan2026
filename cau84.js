let arr = [1 , 3 , "hello" , "cat" , 456 ];

for(let i of arr){
    if(isNaN(i) && !Number.isInteger(i)){
        alert(`${i} Không phải số nguyên`);
    }else{
        alert(`${i} là số nguyên`);
    }
}