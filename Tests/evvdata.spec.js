import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({
    path: './config.env'
});


test('Read Environment Variables', async () => {

    console.log("URL :", process.env.BASE_URL);
    console.log("Username :", process.env.USERNAME);
    console.log("Password :", process.env.PASSWORD);
    console.log("Browser :", process.env.BROWSER);
    console.log("Timeout :", process.env.TIMEOUT);

});