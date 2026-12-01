[
     4,   6,   8,
    34, 345, 435,
  3444
]


let arr1 = [34, 345, 435, 3444];
let arr2 = [4, 6, 8];

let newarr = new Array(arr1.length + arr2.length);

let n = 0;
let i = 0;
let j = 0;

while(i<arr1.length && j<arr2.length){

  if(arr1[i]<arr2[j]){
    newarr[n] = arr1[i]
    i++
  }else{
     newarr[n] = arr2[j]
    j++
  }
  n++
}

while(i<arr1.length){
  newarr[n]= arr1[i]
  i++
  n++
}
while(j<arr2.length){
  newarr[n]= arr2[j]
  j++
  n++
}

console.log(newarr)
