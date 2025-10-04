import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 100 }, // Ramp up to 100 users over 30 seconds
  ],
};

const BASE_URL = 'http://192.168.189.101:5000';

export default function () {
  // Test login endpoint
  const loginRes = http.post(`${BASE_URL}/api/login`, JSON.stringify({
    email: 'test@test.com',
    password: '1234'
  }), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(loginRes, {
    'login status is 200': (r) => r.status === 200,
    'login response has message': (r) => r.json('message') === 'Login successful',
  });

  // Test creating a post
  const postContent = `Test post ${Date.now()}`;
  const createPostRes = http.post(`${BASE_URL}/api/posts`, JSON.stringify({
    post: postContent
  }), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(createPostRes, {
    'create post status is 201': (r) => r.status === 201,
  });

  // Test getting posts
  const getPostsRes = http.get(`${BASE_URL}/api/posts`);

  check(getPostsRes, {
    'get posts status is 200': (r) => r.status === 200,
    'get posts returns array': (r) => Array.isArray(r.json()),
  });

  sleep(1);
}