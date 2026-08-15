import { test, expect } from '@playwright/test';

test('Put Request', async ({ request }) => {

    const response = await request.put('https://restful-booker.herokuapp.com/booking/1',
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': 'token=abc123',
                'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
            },

            data: {
                firstname: "Satyam",
                lastname: "Tikhade",
                totalprice: 500,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-08-10",
                    checkout: "2026-08-15"
                },
                additionalneeds: "Breakfast"
            }
        }
    );

    const resonseBody = await response.json();
    console.log('response body', resonseBody);

    console.log("Status Code:", response.status());

    const responseBody = await response.json();

    console.log("Response Body:", responseBody);

    expect(response.status()).toBe(200);

    expect(responseBody.firstname).toBe("Satyam");
    expect(responseBody.lastname).toBe("Tikhade");




});