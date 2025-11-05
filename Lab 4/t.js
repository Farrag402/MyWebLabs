function iseven(x) {
    return x % 2 == 0
}

nums = [1,2,3,4,5,6]

nums.filter(iseven) 

function filt(acc, x) {
    if (iseven(x)) {
        acc.push(x)
    }
    return acc
}

nums.reduce(filt, []) 