import { test, expect } from '@playwright/test';

test('GET Request with Headers', async ({ request }) => {

    // Start Time
    const startTime = Date.now();

    // GET Request with Headers
    const response = await request.get(
        'https://restful-booker.herokuapp.com/booking/1',
        {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }
    );

    // Response Time
    const responseTime = Date.now() - startTime;

    console.log('Response Time:', responseTime, 'ms');

    // Response Body
    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    // Status Code
    const statusCode = response.status();

    console.log('Status Code:', statusCode);

    // Status Code Validation
    expect(statusCode).toBe(200);

    // Response Body Validation
    expect(responseBody.firstname).toBe('Eric');

    expect(responseBody.lastname).toBe('Jackson');

    expect(responseBody.totalprice).toBe(172);

    expect(responseBody.depositpaid).toBe(false);

    // Nested JSON Validation
    expect(responseBody.bookingdates.checkin).toBe('2023-09-27');

    expect(responseBody.bookingdates.checkout).toBe('2024-12-25');

});