const sql = require('mssql');
const { sendEmail } = require('../services/email/emailService.js');

async function enviarEmail(){
        await sendEmail({
        to: "apazadavid098@gmail.com",
        template: "certificadoEmitido",
        params: ["Juan Pérez", "ABC123XYZ"]
    });
}
// enviarEmail()

const CONFIG = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
}
const DEV_CONFIG = {
    user: process.env.DEV_DB_USER,
    password: process.env.DEV_DB_PASSWORD,
    server: process.env.DEV_DB_SERVER,
    database: process.env.DEV_DB_NAME,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
}
const QA_CONFIG = {
    user: process.env.QA_DB_USER,
    password: process.env.QA_DB_PASSWORD,
    server: process.env.QA_DB_SERVER,
    database: process.env.QA_DB_NAME,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
}

const pools = {}

function createPool(config){
    const key = JSON.stringify(config)
    if(pools[key]){
        throw new Error('Pool ya existente')
    }
    pools[key] = new sql.ConnectionPool(config).connect();
    return pools[key]
}

function getPool(config){
    const key = JSON.stringify(config);
    return pools[key] || null
}
function getCreatePool(config){
    const key = JSON.stringify(config);
    let pool = getPool(config);
    if(pool) { return pool}
    else { return createPool(config)}
}
async function closePool(config){
    const key = JSON.stringify(config);
    if(pools[key]){
        const pool = await pools[key];
        pool.close();
        delete pools[key];
        return true;
    }
    return false;
}
async function CloseAllPools(){
    for(const key in pools[key]){
        const pool = await pools[key];
        pool.close();
    }
    for(const key in pools){
        delete pools[key];
    }
    return true;
}

// Tipos de conexion a entorno de BD
async function getConnectionProd(){
    try {
        const pool = await getCreatePool(CONFIG);
        return {pool, sql};
    } catch (error) {
        console.log('--- src/db/conexion.js');
        console.log(error);
    }
}
async function getConnectionQa(){
    try {
        const pool = await getCreatePool(QA_CONFIG);
        return {pool, sql};
    } catch (error) {
        console.log('--- src/db/conexion.js');
        console.log(error);
    }
}
async function getConnectionDev(){
    try {
        const pool = await getCreatePool(DEV_CONFIG);
        return {pool, sql};
    } catch (error) {
        console.log('--- src/db/conexion.js');
        console.log(error);
    }
}

async function getConnection(){
    const dbServer = process.env.DB_SERVER_FOCUS
    if(dbServer === 'PROD'){
        console.warn('Func getConnection: Conexion a BD Producción');
        return await getConnectionProd()
    }
    if(dbServer === 'QA'){
        console.warn('Func getConnection: Conexion a BD Calidad');
        return await getConnectionQa()
    }
    if(dbServer === 'DEV'){
        console.warn('Func getConnection: Conexion a BD Desarrollo');
        return await getConnectionDev()
    }
    else{
        throw new Error('NO SE CONSIGNO EL ENTORNO DE EJECUCIÓN PARA LA BASE DE DATOS')
    }
}

// prueba de conexion
// getConnection()

module.exports = { getConnection, closePool, CloseAllPools }