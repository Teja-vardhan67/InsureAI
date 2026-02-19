const fs = require('fs');
try {
    fs.writeFileSync('hello.log', 'Hello world file\n');
    console.log('Hello console stdout');
} catch (e) {
    console.error(e);
}
