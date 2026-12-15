const func = (x = 0) => { 
    let sum = x;

    function addNum(num = 0) {
        sum += num;
        return addNum;
    }

    addNum.valueOf = () => sum;
    addNum.toString = () => String(sum);

    return addNum;
};

console.log(Number(func(2)(3)(5)));
console.log(String(func(2)(3)(5)));
