import requests

res_log = requests.post("http://127.0.0.1:8000/api/auth/login", json={
    "email": "test_new@test.com",
    "password": "password123"
})
print("Login:", res_log.status_code)
if res_log.status_code == 200:
    token = res_log.json()["data"]["access_token"]
    print("Token:", token)
    res_me = requests.get("http://127.0.0.1:8000/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    print("Me:", res_me.status_code, res_me.text)
