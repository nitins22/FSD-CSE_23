function test1(cb) {
    setTimeout(() => {
        console.log("test 1")
        cb();
    }, 2000)
}
function test2(cb) {
    setTimeout(() => {
        console.log("test 2")
        cb();
    }, 1000)
}
function test3(cb) {
    setTimeout(() => {
        console.log("test 3")
        cb();
    }, 500)
}
function test4(cb) {
    setTimeout(() => {
        console.log("test 4")
        cb();
    }, 200)
}

test1(() => {
    test2(() => {
        test3(() => {
            test4(() => {
                console.log("All tests completed");
            });
        });
    });
});

