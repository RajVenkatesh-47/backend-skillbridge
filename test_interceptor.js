import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.response.use(
    response => {
        if (response.data && response.data.success !== undefined) {
             return response.data;
        }
        return response;
    }
);

async function runTest() {
    try {
        const res = await api.post('/auth/login', {
            email: "fronttest@test.com",
            password: "password123"
        });
        console.log("Response:", res);
        console.log("Success flag:", res.success);
    } catch (e) {
        console.log("Error:", e);
    }
}
runTest();
