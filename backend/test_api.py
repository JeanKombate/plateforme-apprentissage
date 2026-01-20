import requests

r = requests.post('http://localhost:5000/api/auth/login', json={
    'email': 'test789@test.com',
    'password': 'Test1234'
})
print("Status:", r.status_code)
print("Text:", r.text)
