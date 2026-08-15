import { test } from '@playwright/test';
import csv from 'csvtojson';

test('Read CSV File', async () => {

    const users = await csv().fromFile('./utils/dataCSV.csv');

    console.log(users);

    // Count Rows
    // -------------------------------
    const rowCount = users.length;
    console.log("Total Rows:", rowCount);

    const columnCount = Object.keys(users[0]).length;
    console.log("Total Columns:", columnCount);

    // -------------------------------
    // Print All Data
    // -------------------------------
    console.log("All Data:");

    for (const user of users) {
        console.log(user);
    }

    // -------------------------------
    // Print Particular Row
    // -------------------------------
    console.log("Second Row:");
    console.log(users[1]);

    // -------------------------------
    // Print Particular Value
    // -------------------------------
    console.log("First Username:");
    console.log(users[0].username);

    console.log("Second Password:");
    console.log(users[1].password);

    console.log("Third City:");
    console.log(users[2].city);

   

});