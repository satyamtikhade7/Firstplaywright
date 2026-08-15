import { test, expect } from '@playwright/test';

test('Patch Request', async ({ request }) => {

    const response = await request.patch(
        'https://restful-booker.herokuapp.com/booking/1',
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=abc123',
                'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
            },

            data: {
                'firstname': "James",
                'lastname': "Brown"
            }
        }
    );


    console.log("Status Code:", response.status());

    const responseBody = await response.json();

    console.log("Response Body:", responseBody);


    // Status code validation
    expect(response.status()).toBe(200);


    // Response validation
    expect(responseBody.firstname)
        .toBe("James");

    expect(responseBody.lastname)
        .toBe("Brown");

});