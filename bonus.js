/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let miss = 0;
    let num = 1;
    let i = 0;

    while (miss < k) {
        if (i < arr.length && arr[i] === num) {
            i++;
        } else {
            miss++;
            if (miss === k) return num;
        }
        num++;
    }
};
findKthPositive([2,3,4,7,11], 5)
findKthPositive([1,2,3,4], 2)