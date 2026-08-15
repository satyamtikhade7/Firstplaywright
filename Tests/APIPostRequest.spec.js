import { test, expect } from '@playwright/test';

test('Post Request', async ({ request }) => {

    const starttime = Date.now();
    const response = await request.post('https://restful-booker.herokuapp.com/booking',
        {
            headers: {

                'Content-Type': 'application/json',
                'Accept': 'application/json'

            },

            data: {
                "firstname": "Satyam",
                "lastname": "Tikhade",
                "totalprice": 500,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2026-08-10",
                    "checkout": "2026-08-15"
                },
                "additionalneeds": "Breakfast"
            }

        }
    )

    const endtime = Date.now();

    //Reponse Time
    const responsetime = starttime - endtime;
    console.log('ResponseTime', responsetime)

    // Reponse Body 
    const ResponseBody = await response.json();
    console.log('Response Body', ResponseBody);

    // Response Status Code
    const StatusCode = await response.status();
    console.log('Status code', StatusCode);


    // Assertions

    expect(statusCode).toBe(200);

    expect(responseBody.booking.firstname)
        .toBe("Satyam");

    expect(responseBody.booking.lastname)
        .toBe("Tikhade");

    expect(responseBody.booking.totalprice)
        .toBe(500);

    expect(responseBody.booking.depositpaid)
        .toBe(true);

    expect(responseBody.booking.additionalneeds)
        .toBe("Breakfast");

});