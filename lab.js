// Part 2: Expanding Functionality


const csvData = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let rowData = csvData.split('\n')
let arrOfArr = []

for (i = 0 ; i < rowData.length; i++) {
    let colData = rowData[i].split(',')
    arrOfArr.push(colData)
}

console.log(arrOfArr);

// arrOfArr.forEach((numArray, i) => {
//     console.log(arrObj);
// });





// Part 3: Transforming Data

// let arrObj = {}

// for (j = 0; j < arrOfArr.length -1; j++) {
//     for (k = 0; k < arrOfArr[j].length; k++ ) {
//         let newKey = arrOfArr[0][k];
//         arrObj[newKey] = arrOfArr[j + 1][k]
//         // console.log(newKey)
//     }
//     arrOfArr[j] = arrObj
//     console.log(arrOfArr)

// }
// console.log(arrObj)


// Part 4: Sorting and Manipulating Data