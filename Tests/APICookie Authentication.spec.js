import { test, expect } from '@playwright/test';

test('Cookie Authentication', async ({ request }) => {


    // Step 1: Generate Token

    const authResponse = await request.post(
        'https://restful-booker.herokuapp.com/auth',
        {
            headers: {
                'Content-Type': 'application/json'
            },

            data: {
                username: "admin",
                password: "password123"
            }
        }
    );


    expect(authResponse.status()).toBe(200);


    const authBody = await authResponse.json();

    const token = authBody.token;


    console.log("Token:", token);



    // Step 2: Use Cookie Token for Delete Request

    const deleteResponse = await request.delete(
        'https://restful-booker.herokuapp.com/booking/1',
        {
            headers: {
                'Cookie': `token=${token}`
            }
        }
    );


    console.log("Delete Status:", deleteResponse.status());


    const responseBody = await deleteResponse.text();

    console.log("Response:", responseBody);



    // Validation

    expect(deleteResponse.status()).toBe(201);


});