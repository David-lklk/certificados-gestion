const { getConnection } = require("../../db/conexion");
const { QUERY } = require('../../db/query.js')

/**
 * Guarda el log del envío de correo en la base de datos.
 * @param {Object} data - Información del correo enviado.
 */
async function saveEmailLog(data) {
    let connection;

    try {
        connection = await getConnection();
        const { pool, sql } = connection;

        await pool.request()
            .input("personaId", sql.Int, data.personaId || null)
            .input("eventoId", sql.Int, data.eventoId || null)
            .input("areaId", sql.NVarChar, data.areaId)
            .input("eTo", sql.NVarChar, data.eTo)
            .input("eSubject", sql.NVarChar, data.eSubject)
            .input("eTemplateName", sql.NVarChar, data.eTemplateName)
            .input("eTemplateParams", sql.NVarChar, JSON.stringify(data.eTemplateParams || {}))
            .input("eStatus", sql.NVarChar, data.eStatus)
            .input("eErrorMsg", sql.NVarChar, data.eErrorMsg || null)
            .input("eAttempts", sql.Int, data.eAttempts || 1)
            .input("CreatedBy", sql.NVarChar, data.eCreatedBy || "SYSTEM")
            .execute(QUERY.sp_crearLogEmail);

        console.log(`Log guardado correctamente para ${data.to}`);

        return { ok: true };

    } catch (err) {
        console.error("❌ Error guardando log de correo:", err.message);

        return { ok: false, error: err.message };

    } finally {
        
    }
}

module.exports = { saveEmailLog };