import { test, expect } from '@playwright/test';

test('Bearer Token Authentication', async ({ request }) => {


    // Login API
    const loginResponse = await request.post(
        'https://dummyjson.com/auth/login',
        {
            headers: {
                'Content-Type': 'application/json'
            },

            data: {
                username: "emilys",
                password: "emilyspass"
            }
        }
    );


    // Validate Login Response
    expect(loginResponse.status()).toBe(200);


    // Get Token
    const loginBody = await loginResponse.json();

    const token = loginBody.accessToken;

    console.log("JWT Token:", token);



    // Use Token in Next API Request

    const userResponse = await request.get(
        'https://dummyjson.com/auth/me',
        {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    );


    console.log("User API Status:", userResponse.status());


    const userData = await userResponse.json();

    console.log(userData);


});