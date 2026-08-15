import { test } from '@playwright/test';
import users from '../utils/users.json';

test(`Login - ${users[0]}`, async ({ page }) => {

    console.log(users[0].username);
    console.log(users[0].password);

});