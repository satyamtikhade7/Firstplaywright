import { test, expect } from '@playwright/test';

test('Post Request', async ({ request }) => {


    const response = await request.delete('https://restful-booker.herokuapp.com/booking/1',
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=abc123',
                'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
            }


        }
    );

    // Response Status Code
    console.log('Status Code:', response.status());

    // Response Body
    const responseBody = await response.text();
    console.log('Response Body:', responseBody);


    // Assertion
    expect(response.status()).toBe(405);



});