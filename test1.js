const fs = require('fs');

const data = JSON.parse(fs.readFileSync('testcase2.json', 'utf8'));

const n = data.keys.n;
const k = data.keys.k;


let points = [];
let count = 0;

for (let key in data) {
    if (key === "keys") continue;
    if (count >= k) break;

    let base = parseInt(data[key].base);
    let valueStr = data[key].value;
    let y = parseInt(valueStr, base);

    let x = parseInt(key);
    points.push([x, y]);
    count++;
}

function lagrangeInterpolation(points) {
    let C = 0;
    let k = points.length;

    for (let i = 0; i < k; i++) {
        let xi = points[i][0];
        let yi = points[i][1];

        let term = yi;

        for (let j = 0; j < k; j++) {
            if (i !== j) {
                let xj = points[j][0];
                term *= (0 - xj) / (xi - xj);
            }
        }
        C += term;
    }

    return Math.round(C);
}

const secretC = lagrangeInterpolation(points);

console.log("Constant C =", secretC);
