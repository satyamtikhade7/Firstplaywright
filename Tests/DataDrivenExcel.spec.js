import { test } from '@playwright/test';
import * as XLSX from 'xlsx';

test('Read Excel File', async ({ page }) => {

    const workbook = XLSX.readFile('./utils/Code.xlsx');

    const sheet = workbook.Sheets['Sheet1'];

   // const users = XLSX.utils.sheet_to_json(sheet);

   // console.log(users);

    console.log(sheet['A2'].v); // Admin
    console.log(sheet['B2'].v); // admin123
});