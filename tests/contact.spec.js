
import { expect, test } from '@playwright/test';
import { LoginPage } from '../PageObject/login.po.js';
import { ContactPage } from '../PageObject/contact.po.js';
const contactTestData = require('../fixtures/contactFixture.json');

const {
    registerUser,
    deleteUser,
    createEntity,
    deleteEntity,
    validateEntity
} = require('../utils/helper.spec.js');

let accessToken;
let testUser;


test.beforeEach(async ({ page, request }) => {
    const userId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    testUser = {
        firstName: 'Contact',
        lastName: 'Test',
        email: `contact-test-${userId}@example.com`,
        password: 'ContactTest123!'
    };
    accessToken = await registerUser(testUser, { request });

    const login = new LoginPage(page);

    await page.goto('/');
    await login.login(testUser.email, testUser.password);
    await login.verifyValidLogin();
});

test.afterEach(async ({ request }) => {
    if (accessToken) {
        await deleteUser(accessToken, { request });
        accessToken = undefined;
    }
});


test.describe('Contact Testcases', () => {

    // CONTACT ADD TEST
    test('Contact Add Test', async ({ page, request }) => {

        const contact = new ContactPage(page);

        await contact.contactAdd(
            contactTestData.contact.firstName,
            contactTestData.contact
        );

        await contact.viewContact();

        await contact.validateContactCreated(
            contactTestData.contact.firstName
        );

        // API Authentication
        // Create contact using API
        const id = await createEntity(
            accessToken,
            contactTestData.contact,
            '/contacts',
            { request }
        );

        // Delete contact using API
        await deleteEntity(
            accessToken,
            `/contacts/${id}`,
            { request }
        );

        // Validate deleted contact
        await validateEntity(
            accessToken,
            `/contacts/${id}`,
            404,
            { request }
        );
    });


    // CONTACT EDIT TEST
    test('Contact Edit Test', async ({ page, request }) => {

        const Data = {
            firstName: "John",
            lastName: "Doe",
            dateOfBirth: "1990-01-01",
            email: "john.doe@example.com",
            phone: "1234567890",
            address: "123 Main St",
            city: "Anytown",
            state: "CA",
            postal: "12345",
            country: "USA"
        };

        const contact = new ContactPage(page);

        // API Authentication
        // Create contact using API
        const id = await createEntity(
            accessToken,
            Data,
            '/contacts',
            { request }
        );

        // Reload page to display newly created contact
        await page.reload();

        await contact.viewContact();

        // Edit contact
        await contact.contactEdit(
            contactTestData.contactEdit.firstName
        );

        // Validate edited contact
        await contact.validateContactCreated(
            contactTestData.contactEdit.firstName
        );

        // Delete test contact using API
        await deleteEntity(
            accessToken,
            `/contacts/${id}`,
            { request }
        
            
        );

    });

});

test.only('Contact Delete test', async ({ page, request }) => {

    const Data = {
        "firstName": "John",
        "lastName": "Doe",
        "birthdate": "1990-06-30",
        "email": "johndoe@gmail.com",
        "phone": "9898989898",
        "street1": "Address1",
        "city": "City1",
        "stateProvince": "State1",
        "postalCode": "12345",
        "country": "Nepal"
    };

    const contact = new ContactPage(page);

    await createEntity(
        accessToken,
        Data,
        '/contacts',
        { request }
    );

    await page.reload();

    await contact.viewContact(Data.firstName, Data.lastName);

    await contact.contactDelete();

    await expect(page.getByRole('cell', {
        name: `${Data.firstName} ${Data.lastName}`,
        exact: true
    })).toHaveCount(0);

});


