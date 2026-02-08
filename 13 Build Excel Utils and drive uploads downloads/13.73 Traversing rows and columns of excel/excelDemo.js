import exceljs from 'exceljs';

const workBook = new exceljs.Workbook();


async function excelTest() {

    await workBook.xlsx.readFile("C:\\Users\\2464352\\Downloads\\download.xlsx").then(() => {
        const workSheet = workBook.getWorksheet("Sheet1");
        workSheet.eachRow((row, rowNumber) => {
            row.eachCell((cell, colNumber) => {
                // console.log(cell.value);
                process.stdout.write(String(cell.value) + " ");
            })
            console.log();
        })
    })
}

excelTest()



