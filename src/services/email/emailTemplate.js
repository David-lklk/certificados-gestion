const emailTemplates = {
    usuarioAccedio: (usuario, fecha) => ({
        subject: 'Nuevo acceso a tu cuenta',
        html: `
            <h2>Hola ${usuario}</h2>
            <p>Se ha detectado un nuevo acceso a tu cuenta el día <b>${fecha}</b>.</p>
            <p>Si no fuiste tú, contacta soporte inmediatamente.</p>
        `
    }),

    certificadoEmitido: (nombre, codigo) => ({
        subject: 'Tu certificado ya está disponible',
        html: `
            <h2>Hola ${nombre}</h2>
            <p>Tu certificado digital ha sido emitido correctamente.</p>
            <p>Tu código de verificación es: <b>${codigo}</b></p>
        `
    }),

    passwordModificada: (usuario) => ({
        subject: 'Tu contraseña ha sido actualizada',
        html: `
            <h2>Hola ${usuario}</h2>
            <p>Tu contraseña fue modificada con éxito.</p>
            <p>Si no reconoces este cambio, por favor contacta soporte.</p>
        `
    }),
};

module.exports = emailTemplates;