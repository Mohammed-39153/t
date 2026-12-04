const nums = [1, 5, 324, 23, 41, 4, 3123];

const check = nums.some((num) => {
    return num >= 4;
})

console.log(check);