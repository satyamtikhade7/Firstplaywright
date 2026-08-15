import { test } from '@playwright/test';

test('Basic Auth', async ({ request }) => {

    const response = await request.get(
        'https://httpbin.org/basic-auth/admin/password123',
        {
            headers: {
                'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
            }
        }
    );

    console.log(response.status());

});