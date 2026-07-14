var ptr = "";

for (let i = 1; i <= 4; i++) {

    for (let j = 1; j <= 4 - i; j++) {
        ptr += " ";
    }

    for (let k = 1; k <=4; k++) {
        if (i == 4 || k == 1 || k == 2 * i - 1) {
            ptr += "*";
        } else {
            ptr += " ";
        }
    }

    ptr += "\n";
}

console.log(ptr);