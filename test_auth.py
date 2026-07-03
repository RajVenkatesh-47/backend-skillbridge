import requests

res_reg = requests.post("http://127.0.0.1:8000/api/auth/register", json={
    "name": "Test User",
    "email": "test_new@test.com",
    "password": "password123",
    "preferred_language": "en"
})
print("Register:", res_reg.status_code, res_reg.text)

res_log = requests.post("http://127.0.0.1:8000/api/auth/login", json={
    "email": "test_new@test.com",
    "password": "password123"
})
print("Login:", res_log.status_code, res_log.text)
