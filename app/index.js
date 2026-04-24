const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('PVC Working 🚀'));
app.listen(3000);
