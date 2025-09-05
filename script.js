// Part 1: Refactoring Old Code
let index = 0; 
let cellOne = "";
let cellTwo = "";
let cellThree = "";
let cellFour = "";
let currCell = "";

let numCol = 0

let csvData = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";



while (index < csvData.length) {
  if (csvData[index] == ",") {
    numCol++
    // index++; //don't include the comma
    // if (cellOne.length == 0) {
    //   cellOne = currCell; 
    // } else if (cellTwo.length == 0) {
    //   cellTwo = currCell;
    // } else if (cellThree.length == 0) {
    //   cellThree = currCell;
    // } 
    // currCell = ""; //reset current cell string
  }
  else if(csvData[index] == "\n"){
    // cellFour = currCell; //this is the last cell: print and reset everything to continue
    // console.log(`${cellOne},${cellTwo},${cellThree},${cellFour}`);
    // currCell = "";
    // cellOne = "";
    // cellTwo = "";
    // cellThree = "";
    // cellFour = "";
    // index++;
    break;
  } 
//   else {
//     currCell += csvData[index]; 
    index++;
//   }
}





console.log(numCol)




// Part 2: Expanding Functionality

let rowData = csvData.split('\n')
let arrOfArr = []

for (i = 0 ; i < rowData.length; i++) {
    let colData = rowData[i].split(',')
    arrOfArr.push(colData)
}

console.log(arrOfArr);








// Part 3: Transforming Data

let arrObj= {}


for (j = 0; j < arrOfArr.length -1; j++) {

    for (k = 0; k < arrOfArr[j].length; k++) {
        let newKey = arrOfArr[0][k];
        arrObj[newKey] = arrOfArr[j+1][k]
        // console.log(newKey)
    }
    arrOfArr[j] = arrObj
    console.log(arrOfArr)


}
console.log(arrObj)






// Part 4: Sorting and Manipulating Data








// Part 5: Full Circle