let n = 12;

let a = 1;
let b = 2;

for (let i = 0; i < n; i++) {

    console.log(a);

    let next = a + b;

    a = b;
    b = next;
}