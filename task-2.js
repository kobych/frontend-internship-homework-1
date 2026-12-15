const str = 'one.two.three.four.five';

function createNestedObject(string) {
    if (typeof string === 'string') {
        return string.split('.').reduceRight((acc, curr) => ({ [curr]: acc }), {});
    }
}

function createNestedObjectForEach(string) {
    if (typeof string === 'string') {
        let forEachResult = {};
        string.split('.').reverse().forEach(element => {
            forEachResult = { [element]: forEachResult };
        });
        return forEachResult;
    }
}

function createNestedObjectForOf(string) {
    if (typeof string === 'string') {
        let forOfResult = {};
        for (const element of string.split('.').reverse()) {
            forOfResult = { [element]: forOfResult };
        }
        return forOfResult;
    }
}

console.log(createNestedObject(str));
console.log(createNestedObjectForEach(str));
console.log(createNestedObjectForOf(str));
