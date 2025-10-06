const express = require('express');
const path = require('path');
const cors = require('cors');
require('./Database/DbConfig');

const PORT = process.env.PORT || 3001;
const HTTP_SERVER = express();

HTTP_SERVER.use(express.json());
HTTP_SERVER.use(express.urlencoded({ extended: false }));
HTTP_SERVER.use(cors());

// Serve images statically
HTTP_SERVER.use('/carimages', express.static(path.join(__dirname, 'public/CarImages')));

// Routes
HTTP_SERVER.use('/', require('./App'));

HTTP_SERVER.listen(PORT, () => {
    console.log(`🚗 Server running on PORT ${PORT}`);
});