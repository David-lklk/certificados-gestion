const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false, // true para 465
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// opcional: verifica la conexión
transporter.verify((error, success) => {
    if (error) {
        console.error("Error con SMTP:", error);
    } else {
        console.log("SMTP conectado correctamente");
    }
});

module.exports = transporter;