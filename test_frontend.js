import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

async function runTest() {
    try {
        console.log("Registering user...");
        const regRes = await api.post('/auth/register', {
            name: "Frontend Test",
            email: "fronttest@test.com",
            password: "password123"
        });
        console.log("Register Response:", regRes.status, regRes.data);
    } catch (e) {
        console.log("Register Error:", e.response?.status, e.response?.data);
    }

    try {
        console.log("Logging in...");
        const logRes = await api.post('/auth/login', {
            email: "fronttest@test.com",
            password: "password123"
        });
        console.log("Login Response:", logRes.status, logRes.data);

        const token = logRes.data.data.access_token;
        console.log("Got token:", token);

        console.log("Fetching /me...");
        const meRes = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log("Me Response:", meRes.status, meRes.data);

    } catch (e) {
        console.log("Login Error:", e.response?.status, e.response?.data);
    }
}

runTest();
