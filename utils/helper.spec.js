
const axios = require('axios');
const { expect } = require('@playwright/test');

let apiUrl;

// Authenticate User
async function authenticateUser(username, password, { request }) {
    const apiUrl = await getApiBaseUrl();

    const headers = {
        'Content-Type': 'application/json',
    };

    const requestBody = {
        email: username,
        password: password,
    };

    const response = await request.post(`${apiUrl}/users/login`, {
        data: requestBody,
        headers,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const token = responseBody.token;

    return token;
}

// Register User
async function registerUser(userData, { request }) {
    const apiUrl = await getApiBaseUrl();

    const response = await request.post(`${apiUrl}/users`, {
        data: userData,
        headers: {
            'Content-Type': 'application/json',
        },
    });

    expect(response.status()).toBe(201);

    const responseBody = await response.json();
    if (!responseBody.token) {
        throw new Error('User registration response did not include an authentication token.');
    }

    return responseBody.token;
}

// Delete User
async function deleteUser(accessToken, { request }) {
    const apiUrl = await getApiBaseUrl();

    const response = await request.delete(`${apiUrl}/users/me`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
    });

    expect(response.status()).toBe(200);
}

// Get API Base URL
async function getApiBaseUrl() {
    apiUrl = process.env.API_BASE_URL || process.env.API_BAS_URL;

    if (!apiUrl) {
        apiUrl = 'https://thinking-tester-contact-list.herokuapp.com';
    }

    return apiUrl;
}

// Create Entity
async function createEntity(accessToken, userData, module, { request }) {
    const apiUrl = await getApiBaseUrl();

    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
    };

    const response = await request.post(apiUrl + module, {
        headers,
        data: userData,
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(201);

    if (responseBody && responseBody._id) {
        return responseBody._id;
    } else {
        return null;
    }
}

// Delete Entity
async function deleteEntity(accessToken, module, { request }) {
    const apiUrl = await getApiBaseUrl();

    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
    };

    const response = await request.delete(apiUrl + module, {
        headers,
    });
    const statusCode = response.status();
    expect(statusCode).toBe(200);
}

// Validate Entity
async function validateEntity(accessToken, module, status, { request }) {
    const apiUrl = await getApiBaseUrl();

    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
    };

    const response = await request.get(apiUrl + module, {
        headers,
    });

    const statusCode = response.status();

    expect(statusCode).toBe(parseInt(status));
}

// Get Entity
async function getEntity(accessToken, module, status, { request }) {
    const apiUrl = await getApiBaseUrl();

    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
    };

    const response = await request.get(apiUrl + module, {
        headers,
    });

    const statusCode = response.status();

    expect(statusCode).toBe(parseInt(status));

    const responseBody = await response.json();

    if (responseBody && responseBody.length > 0 && responseBody[0]._id) {
        return responseBody[0]._id;
    } else {
        return null;
    }
}

// Export Functions
module.exports = {
    authenticateUser,
    registerUser,
    deleteUser,
    createEntity,
    deleteEntity,
    validateEntity,
    getEntity
};

