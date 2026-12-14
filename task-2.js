const str = 'one.two.three.four.five';

const splitStrReversed = str.split('.').reverse();

const reduceResult = splitStrReversed.reduce(
    (acc, curr) => { return { [curr]: acc } },
    {}
);

let forEachResult = {};
splitStrReversed.forEach(element => {
    forEachResult = { [element]: forEachResult };
});

let forOfResult = {};
for (const element of splitStrReversed) {
    forOfResult = { [element]: forOfResult };
}


console.log(reduceResult);
console.log(forEachResult);
console.log(forOfResult);
