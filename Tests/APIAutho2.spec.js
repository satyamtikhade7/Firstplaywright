import { test, expect } from '@playwright/test';

test('OAuth 2.0 Authentication', async ({ request }) => {


    // Generate Access Token

    const tokenResponse = await request.post(
        'https://api.example.com/oauth/token',
        {
            headers:{
                'Content-Type':'application/json'
            },

            data:{
                client_id:'your_client_id',
                client_secret:'your_client_secret',
                grant_type:'client_credentials'
            }
        }
    );


    expect(tokenResponse.status()).toBe(200);


    const tokenBody = await tokenResponse.json();


    const accessToken = tokenBody.access_token;


    console.log("Access Token:", accessToken);



    // Step 2: Call Protected API

    const response = await request.get(
        'https://api.example.com/users',
        {
            headers:{
                'Authorization': `Bearer ${accessToken}`
            }
        }
    );


    console.log("API Status:", response.status());


    const body = await response.json();

    console.log(body);


});