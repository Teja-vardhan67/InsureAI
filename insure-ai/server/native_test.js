const http = require('http');

const data = JSON.stringify({
    name: "Automated Verifier",
    email: `auto.verify.${Date.now()}@test.com`,
    password: "password123",
    role: "Customer"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
};

console.log("Sending registration request...");

const req = http.request(options, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => {
        console.log("=== API STATUS ===");
        console.log(res.statusCode);
        console.log("=== API RESPONSE ===");
        console.log(body);
        process.exit(0);
    });
});

req.on('error', (e) => {
    console.error(`=== CONNECTION ERROR ===\n${e.message}`);
    process.exit(1);
});

req.write(data);
req.end();
