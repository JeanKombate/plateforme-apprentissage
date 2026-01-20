import requests

response = requests.post('http://localhost:5000/api/auth/register', json={
    'email': 'test@eduverse.com',
    'password': 'Test1234',
    'first_name': 'Jean',
    'last_name': 'Dupont'
})
print(response.json())

response2 = requests.post('http://localhost:5000/api/auth/login', json={
    'email': 'test@eduverse.com',
    'password': 'Test1234'
})
print(response2.json())
