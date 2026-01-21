import requests

r = requests.post('http://localhost:5000/api/auth/login', json={
    'email': 'test@educate.com',
    'password': 'test123'
})
print("Status:", r.status_code)
print("Text:", r.text)
