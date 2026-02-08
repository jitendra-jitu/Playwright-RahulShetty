import exceljs from 'exceljs';


async function excelTest(sourceTxt,targetTxt,change,filePath) {

    
    const workBook = new exceljs.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet("Sheet1");

    const output=await readFile(sourceTxt,workSheet);

    const cell = workSheet.getCell(output.row, output.column+change.colChange);
    cell.value = targetTxt;
    await workBook.xlsx.writeFile(filePath);

}

async function readFile(textSearch,workSheet) {

    let output = { row: "-1", column: "-1" };

    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value == textSearch) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })
    })   
    return output; 
}

let filePath="C:\\Users\\2464352\\Downloads\\download.xlsx";
let sourceTxt="Mango";
let targetTxt=420;

excelTest(sourceTxt,targetTxt,{rowChange:0,colChange:2},filePath);



