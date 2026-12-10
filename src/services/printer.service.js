const printer = require('../config/printer.config');
const { base64Decode, base64UrlDecode } = require('../utils/base64');
const printTicket = require('../utils/printTicket');
const { printComanda } = require('../utils/printComanda');
const { validateComandaPayload } = require('../utils/validateComanda');

class PrintJobError extends Error {
    constructor(httpStatus, body) {
        super(body && body.message ? body.message : 'print error');
        this.name = 'PrintJobError';
        this.httpStatus = httpStatus;
        this.body = body;
    }
}

const invalidPayload = (message) => new PrintJobError(400, {
    statusCode: 2,
    status: 'invalid_payload',
    message,
});

const printerNotAvailable = () => new PrintJobError(409, {
    statusCode: 1,
    status: 'printer_not_available',
    printerStatus: false,
});

const printData = async (data) => {
    try {
        let ticketData = await base64Decode(data);
        ticketData = JSON.parse(ticketData);
        const printResult = await printTicket(ticketData);
        return printResult;
    } catch (error) {
        throw error;
    }
}

// Decodifica base64url -> JSON, valida, verifica impresora e imprime comanda/cancelación.
const printComandaData = async (data, tipo) => {
    if (!data || !/^[A-Za-z0-9_-]+$/.test(data)) {
        throw invalidPayload('El payload debe estar codificado en base64url');
    }

    let payload;
    try {
        const decoded = base64UrlDecode(data);
        payload = JSON.parse(decoded);
    } catch (error) {
        throw invalidPayload('No se pudo decodificar el JSON del payload');
    }

    const validationError = validateComandaPayload(payload, tipo);
    if (validationError) {
        throw invalidPayload(validationError);
    }

    let printerConnected = false;
    try {
        printerConnected = await printer.isPrinterConnected();
    } catch (error) {
        throw printerNotAvailable();
    }
    if (!printerConnected) {
        throw printerNotAvailable();
    }

    try {
        const printResult = await printComanda(payload, tipo);
        if (!printResult) {
            throw printerNotAvailable();
        }
        return true;
    } catch (error) {
        if (error instanceof PrintJobError) {
            throw error;
        }
        throw new PrintJobError(500, {
            statusCode: 3,
            status: 'print_error',
            message: error.message,
        });
    }
}

const printerStatus = async () => {
    try {
        const printerConnected = await printer.isPrinterConnected();
        return printerConnected;
    } catch (error) {
        throw error;
    }
}

module.exports = { printData, printComandaData, printerStatus, PrintJobError }