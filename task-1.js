const func = (x) => { 
    let sum = x;

    function addNum(num) {
        sum += num;
        return addNum;
    }

    addNum.valueOf = () => sum;
    return addNum;
};

console.log(Number(func(2)(3)(5)));
