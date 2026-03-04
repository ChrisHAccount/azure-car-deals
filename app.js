const express = require('express');
const app = express();

app.use(express.static('public')); //tells Express to serve everything in the 'public' folder

app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port}`);
});