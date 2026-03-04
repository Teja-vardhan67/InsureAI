const user = {
    name: "Auto Tester",
    email: `test.auto.${Date.now()}@example.com`,
    password: "password123",
    role: "Customer"
};

fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
})
    .then(res => res.json().then(data => ({ status: res.status, data })))
    .then(result => {
        console.log("=== API RESPONSE ===");
        console.log(JSON.stringify(result, null, 2));
    })
    .catch(err => {
        console.error("=== ERROR ===");
        console.error(err);
    });
