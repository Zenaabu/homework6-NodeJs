// Zena Abu Mifleh + Marsel Khoury

const { randomInt } = require("crypto");
const fs = require("fs");
const path = require("path");
const currPath = path.join(__dirname, "input");
let textIn = []; // to save all the lines in each file (the content of each file)
let i = 0; // will use it to save the index of the file
let strRes = "";

// a function that builds 3 text files in the input directory
function buildInputFiles() {
  const maxCount = 3;
  for (let i = 0; i < maxCount; i++) {
    let fileName = path.join(currPath, i + 1 + ".txt");
    const maxRow = 1 + randomInt(maxCount * 2); // random number of rows (between 1 and 6)
    let str = "";
    for (let j = 1; j <= maxRow; j++)
      str += String.fromCharCode(97 + (i % 26)) + j + "\n";
    str = str.substring(0, str.length - 1);
    fs.writeFileSync(fileName, str);
  }
}

// a function that reads the files and build a new output file according to the question
function readInputFile() {
  let fileObjs = fs.readdirSync(currPath, { withFileTypes: true });
  const allLines = [];
  const indexes = []; // to save the number of lines we copied from each file

  fileObjs.forEach((file) => {
    if (path.extname(file.name) == ".txt") {
      const tmpPath = path.join(currPath, file.name);
      let tmpText = fs.readFileSync(tmpPath, "utf-8");
      textIn = tmpText.split("\n"); // to save each text of the file in an array
      console.log("file" + file.name);
      allLines[i] = textIn; // to save each file array in the array (array of arrays)
      indexes[i] = 0;
      i++; // index of the files
    }
  });

  let count = 1; // amount of lines we take each time

  // work if there is still lines in at least one file
  while (hasLines(allLines, indexes)) {
    i = 0; // index of the files

    // work until finishing the files
    while (i < allLines.length) {
      let taken = 0; // amount of taken lines from each file

      // work while the taken lines from the file is still below the amount of lines that we need
      // and while there is still lines in the file
      while (taken < count && indexes[i] < allLines[i].length) {
        // save the line
        strRes += allLines[i][indexes[i]] + "\n";
        indexes[i]++;
        taken++;
      }
      i++; // continue to the next file
    }
    count++;
  }

  // write a new file named fileOut
  const outPath = path.join(__dirname, "fileOut.txt");
  fs.writeFileSync(outPath, strRes);
}

// a function that gets the allLines array and the indexes array
// allLines - an array of arrays (each array in it has the lines in each file)
// indexes - an array that saves index of the line in each file in the allLine array
// it returns true if there is still lines in at least one file and false if not
function hasLines(allLines, indexes) {
  let fileIndex = 0;
  let hasMore = false;

  // work while there is files in the allLine array and there is no more lines in the previous file
  while (fileIndex < allLines.length && !hasMore) {
    if (indexes[fileIndex] < allLines[fileIndex].length) hasMore = true;
    fileIndex++;
  }

  return hasMore;
}

buildInputFiles();
readInputFile();
