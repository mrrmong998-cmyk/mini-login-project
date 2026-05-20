const express = require('express');
const app = express();
app.use(express.json());
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '1234') {
        res.send({ message: 'Login successful' });
    } else {
        res.status(401).send({ message: 'Invalid credentials' })
    };});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});