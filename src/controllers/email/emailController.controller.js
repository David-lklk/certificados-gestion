const { sendBulkEmails } = require("../../services/email/emailDispatcher.js");

async function enviarCorreosMasivos(req=Request, res=Response) {
    const { lista } = req.body;

    if (!Array.isArray(lista) || lista.length === 0) {
        return res.status(400).json({ msg: "Debe enviar una lista de correos válida" });
    }

    // Ejemplo: enviar 10 en paralelo
    const results = await sendBulkEmails(lista, 10);

    return res.json({
        total: lista.length,
        enviados: results.filter(r => r.success).length,
        fallidos: results.filter(r => !r.success).length,
        detalle: results
    });
}

module.exports = { enviarCorreosMasivos };