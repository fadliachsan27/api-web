const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Routes
const karyawanRoutes = require('./routes/karyawan');
const absensiRoutes = require('./routes/absensi');
const jobdeskRoutes = require('./routes/jobdesk');
const penggajianRoutes = require('./routes/penggajian');

app.use('/api/karyawan', karyawanRoutes);
app.use('/api/absensi', absensiRoutes);
app.use('/api/jobdesk', jobdeskRoutes);
app.use('/api/penggajian', penggajianRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
