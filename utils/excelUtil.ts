import * as XLSX from 'xlsx';

export function getTestData(sheetName: string) {
    const workbook = XLSX.readFile('./utils/testData.xlsx');
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
}