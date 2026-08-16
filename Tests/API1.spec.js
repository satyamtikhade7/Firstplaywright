import { test, expect } from '@playwright/test';

// first get program

test('Get Request 123', async ({ request }) => {


    const response = await request.get('https://reqres.in/api/users/2');

    console.log(response.status());

});

test('Post Request', async ({ request }) => {


    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'Satyam',
            job: 'QA'
        }
    });

});

test('Get Request111', async ({ request }) => {


    const response = await request.get('https://reqres.in/api/users/2');

    console.log(response.status());

});


test('put', async ({ request }) => {


    await request.put(url, {
        data: {
            name: 'Satyam',
            job: 'Automation Tester'
        }
    });

});

