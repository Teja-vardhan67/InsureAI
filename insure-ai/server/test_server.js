const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello from test server'));
app.listen(5000, () => {
    console.log('Test server running on port 5000');
    // Also write to file to be sure
    const fs = require('fs');
    fs.writeFileSync('test_server.log', 'Server started\n');
});
