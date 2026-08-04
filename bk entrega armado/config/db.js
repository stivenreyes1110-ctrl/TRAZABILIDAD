const sql = require('mssql');

const dbConfig = {
    user: 'BELEN',
    password: 'DGH2013',
    server: '128.0.13.1',
    database: 'DGEMPRES01',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

let pool;

const conexion = async () => {
    if (pool?.connected) {
        return pool;
    }

    pool = await sql.connect(dbConfig);
    return pool;
};

module.exports = { conexion, dbConfig };
