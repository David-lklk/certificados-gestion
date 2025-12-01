const transporter = require('./transporter.js');
const templates = require('./emailTemplate.js');
const { saveEmailLog } = require('../email/emailLog.js')

async function sendEmail(emailData) {
    const { eTo, eTemplateName, eTemplateParams, personaId, eventoId, userId, areaId, bcc} = emailData
    let subject = "";
    try {
        // obtener plantilla por nombre
        if (!templates[eTemplateName]) {
            throw new Error(`La plantilla '${eTemplateName}' no existe`);
        }

        const tpl = templates[eTemplateName](...eTemplateParams);
        subject = tpl.subject;

        const mailOptions = {
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: eTo,
            bcc: bcc || undefined,
            subject: tpl.subject,
            html: tpl.html
        };

        const info = await transporter.sendMail(mailOptions);

        console.log("Correo enviado:", info.messageId);

        // Registrar log exitoso
        await saveEmailLog({
            personaId, eventoId, eTo, subject, eTemplateName, eTemplateParams,
            eStatus: "SUCCESS", eErrorMsg: null, eAttempts: 1,
            createdBy: userId || "SYSTEM"
        })
        return { status: true, messageId: info.messageId };

    } catch (error) {
        await saveEmailLog({
            personaId, eventoId, eTo, subject, eTemplateName, eTemplateParams,
            eStatus: "FAILED", eErrorMsg: error.message, eAttempts: 1, createdBy: userId || "SYSTEM"
        })
        console.error("Error al enviar correo:", error);
        return { status: false, error: error.message };
    }
}

module.exports = { sendEmail };