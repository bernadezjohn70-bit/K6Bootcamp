from flask import Flask, request, jsonify, session
from flask_cors import CORS

app = Flask(__name__)
app.secret_key = 'supersecretkey'  # Change this in production
CORS(app, supports_credentials=True)

# In-memory storage
posts = []

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    if data.get('email') == 'test@test.com' and data.get('password') == '1234':
        session['user'] = 'test@test.com'
        return jsonify({'message': 'Login successful'}), 200
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    session.pop('user', None)
    return jsonify({'message': 'Logout successful'})

@app.route('/api/posts', methods=['POST'])
def add_post():
    if 'user' not in session:
        return jsonify({'message': 'Unauthorized'}), 401
    
    data = request.get_json()
    post = {
        'user': session['user'],
        'content': data.get('post')
    }
    posts.append(post)
    return jsonify({'message': 'Post added successfully'}), 201

@app.route('/api/posts', methods=['GET'])
def get_posts():
    return jsonify(posts)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)