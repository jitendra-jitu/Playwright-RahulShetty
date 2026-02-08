import exceljs from 'exceljs';

const workBook = new exceljs.Workbook();

async function excelTest() {

    let output = { row: "-1", column: "-1" };

    await workBook.xlsx.readFile("C:\\Users\\2464352\\Downloads\\download.xlsx")
    const workSheet = workBook.getWorksheet("Sheet1");

    workSheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {
            if (cell.value == "Apple") {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })

    })

    const cell = workSheet.getCell(output.row, output.column);
    cell.value = "Samsuny Galaxy";
    await workBook.xlsx.writeFile("C:\\Users\\2464352\\Downloads\\download.xlsx");

}

excelTest()



