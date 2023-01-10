const { base64Encode } = require('../utils/base64');

//https://www.afip.gob.ar/fe/qr/especificaciones.asp
const generateVoucherQr = (ticketData) => {

    const { cuit,
            fecha,
            comprobanteNumero,
            cae,
            puntoVenta,
            comprobanteTipo,
            importeNetoTotal,
            cliente,
    } = ticketData;

    const [dia, mes, anio] = fecha.split('/');

    let data = {
        "ver": 1,
        "fecha": `${anio}-${mes}-${dia}`,
        "cuit": Number(cuit.replace(/-/g,'')),
        "ptoVta": puntoVenta,
        "tipoCmp": comprobanteTipo,
        "nroCmp": comprobanteNumero,
        "importe": importeNetoTotal,
        "moneda": "PES",
        "ctz": 1,
        "tipoDocRec": cliente.tipoDocumentoId,
        "nroDocRec": cliente.documentoNro,
        "tipoCodAut": "E",
        "codAut": Number(cae)
    };

    const base64data = base64Encode(JSON.stringify(data));
    const url_qr = process.env.URL_QR_AFIP + base64data;
    return url_qr;
}

module.exports = generateVoucherQr