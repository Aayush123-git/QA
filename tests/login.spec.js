import { test } from '@playwright/test';
import { LoginPage } from '../../pageObjects/login.po';
const testData = require('../../fixtures/loginFixture.json');


test.beforeEach(async ({page}) => {
    await page.goto('/');
})

test.describe('Valid login tests', () => {
    
}
)