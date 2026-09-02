function sum(a, b) {
    return a + b;
}

function sumWithMse(clbk,msg) {
    const result = clbk(5, 10);
    const fresult = "hi" + " " + msg + " "+ "your score is " + result;
    console.log(fresult);
}

sumWithMse(sum, "mr.mohan");