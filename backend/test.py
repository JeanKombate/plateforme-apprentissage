# test.py
from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({'message': 'Ça marche !'})

@app.route('/api/test')
def test():
    return jsonify({'status': 'success'})

if __name__ == '__main__':
    print("🚀 Test en cours...")
    app.run(debug=True, port=5001)