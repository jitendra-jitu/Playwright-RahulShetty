import exceljs from 'exceljs';
import { test } from "@playwright/test";
import * as path from 'path'


async function writeexcelTest(sourceTxt, targetTxt, change, filePath) {


    const workBook = new exceljs.Workbook();
    await workBook.xlsx.readFile(filePath);
    const workSheet = workBook.getWorksheet("Sheet1");

    const output = await readFile(sourceTxt, workSheet);

    const cell = workSheet.getCell(output.row, output.column + change.colChange);
    cell.value = targetTxt;
    await workBook.xlsx.writeFile(filePath);

}

async function readFile(textSearch, workSheet) {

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

let filePath = "C:\\Users\\2464352\\Downloads\\download.xlsx";


test("Strategy to handle download & uploading files", async ({ page }, testInfo) => {

    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    let download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    download = await download;

    const targetDir = testInfo.outputPath();
    const targetPath = path.join(targetDir, 'download.xlsx');
    console.log(targetPath)
    await download.saveAs(targetPath);

    await writeexcelTest("Apple", 420, { rowChange: 0, colChange: 2 }, targetPath);

    const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'), 
        page.click('#fileinput')          
    ]);

    await fileChooser.setFiles(targetPath);
    await page.pause();

})






