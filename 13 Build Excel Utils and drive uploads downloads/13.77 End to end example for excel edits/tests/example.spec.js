import exceljs from 'exceljs';
import { test ,expect} from "@playwright/test";
import * as path from 'path'


async function writeExcelTest(sourceTxt, targetTxt, change, filePath) {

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

    let textSearch="Apple";
    let textToReplace=420;
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");

    // await page.getByRole('button', { name: 'Download' }).click();
    // let download =await page.waitForEvent('download');
    // const dl = download;    
    const [dl] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download' }).click(),
    ]);

    let path=await dl.path();
    console.log(path)

    await writeExcelTest(textSearch,textToReplace , { rowChange: 0, colChange: 2 }, path);

    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(path);

    const textSearchLocator=page.getByText(textSearch);

    const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
    await expect(desiredRow.locator('#cell-4-undefined')).toHaveText(String(textToReplace));

})


