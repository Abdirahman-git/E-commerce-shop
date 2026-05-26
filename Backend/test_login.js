const http = require('http');

const data = JSON.stringify({
    email: "ali@gmail.com",
    password: "ali2233"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/user/admin-login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let responseData = '';
    res.on('data', (chunk) => {
        responseData += chunk;
    });
    res.on('end', () => {
        console.log('Response Status:', res.statusCode);
        console.log('Response Data:', responseData);
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.write(data);
req.end();
