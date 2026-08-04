const sql = require('mssql');

const config =({
    user: 'BELEN',
    host: 'SAKURA',
    database: 'DGEMPRES80',
    password: 'DGH2013',
    options:{
        encrypt: false,
        trustServerCertificate: true
    }
});

module.exports = {
    sql,config
};