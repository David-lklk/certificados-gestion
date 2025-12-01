const pLimit = require("p-limit");
const { sendEmail } = require("./emailService.js");

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(String(email).toLowerCase());
}
async function sendBulkEmails(emails, concurrency = 10) {
    const limit = pLimit(concurrency);

    // 1️⃣ Validar emails antes de enviar
    const invalid = emails.filter(e => !isValidEmail(e.to));
    const validEmails = emails.filter(e => isValidEmail(e.to));

    // 2️⃣ Crear tareas solo para emails válidos
    const tasks = validEmails.map(email =>
        limit(() => sendEmail(email))
    );

    const results = await Promise.allSettled(tasks);

    // 3️⃣ Armar respuestas para emails válidos enviados
    const summaryValid = results.map((r, index) => ({
        email: validEmails[index].to,
        success: r.status === "fulfilled" && r.value.status,
        error: r.value?.error || r.reason?.message || null
    }));

    // 4️⃣ Agregar los emails inválidos al resumen final
    const summaryInvalid = invalid.map(i => ({
        email: i.to,
        success: false,
        error: "Formato de correo inválido"
    }));

    // 5️⃣ Unificar respuestas
    return [...summaryValid, ...summaryInvalid];
}

module.exports = { sendBulkEmails}