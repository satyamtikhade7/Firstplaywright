import { test, expect } from '@playwright/test';

test('GET Request with Headers 12321sdsds', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2', {
        headers: {
            Accept: 'application/json',
            Authorization: 'Bearer YOUR_TOKEN'
        }
    });

    console.log(await response.json());
    expect(response.status()).toBe(401);
});

test('POST Request with Headers', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer YOUR_TOKEN'
        },
        data: {
            name: 'Satyam',
            job: 'Automation Tester'
        }
    });

    console.log(await response.json());
    expect(response.status()).toBe(401);
});

test('put Request with Headers', async ({ request }) => {

    const response = await request.put('https://example.com/api/users/1', {
        headers: {
            Authorization: 'Bearer YOUR_TOKEN',
            Accept: 'application/json'
        },
        data: {
            name: 'Satyam',
            job: 'Senior QA'
        }
    });
});

test('patch Request with Headers', async ({ request }) => {

    const response = await request.patch('https://example.com/api/users/1', {
        headers: {
            Authorization: 'Bearer YOUR_TOKEN'
        },
        data: {
            job: 'Lead QA'
        }
    });
});
