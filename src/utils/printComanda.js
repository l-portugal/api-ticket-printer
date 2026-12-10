const printer = require('../config/printer.config');

const WIDTH = 48;

const pad = (value) => String(value).padStart(2, '0');

// Formatea una fecha ISO (datetime o date-only) a DD/MM/YYYY y HH:mm en horario local.
const formatFechaHora = (fecha) => {
    if (typeof fecha !== 'string') {
        return { fecha: '', hora: null };
    }

    const trimmed = fecha.trim();
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (dateOnly) {
        return { fecha: `${dateOnly[3]}/${dateOnly[2]}/${dateOnly[1]}`, hora: null };
    }

    const date = new Date(trimmed);
    if (Number.isNaN(date.getTime())) {
        return { fecha: trimmed, hora: null };
    }

    return {
        fecha: `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`,
        hora: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
    };
};

const hasValue = (value) => value !== undefined && value !== null && String(value).trim() !== '';

const wrapPrint = (target, text, options = {}) => {
    const prefix = options.prefix || '';
    const fullWidth = options.width || WIDTH;
    const available = Math.max(fullWidth - prefix.length, 1);
    const clean = String(text === undefined || text === null ? '' : text).replace(/\s+/g, ' ').trim();

    if (!clean) return;

    let line = '';
    const flush = () => {
        if (line) {
            target.println(prefix + line);
            line = '';
        }
    };

    clean.split(' ').forEach((originalWord) => {
        let word = originalWord;
        while (word.length > available) {
            flush();
            target.println(prefix + word.slice(0, available));
            word = word.slice(available);
        }
        if (!line) {
            line = word;
        } else if (line.length + 1 + word.length <= available) {
            line += ' ' + word;
        } else {
            flush();
            line = word;
        }
    });

    flush();
};

// Construye el contenido de la comanda/cancelación sobre una instancia de impresora.
const buildComandaTicket = (target, payload, tipo) => {
    const esCancelacion = tipo === 'cancelacion';

    target.alignCenter();
    target.bold(true);
    target.setTextDoubleHeight();
    target.println(esCancelacion ? 'CANCELACIÓN' : 'COMANDA');
    target.setTextNormal();
    target.bold(false);
    target.newLine();

    target.alignLeft();
    const codigoMesa = payload.mesa && payload.mesa.codigo ? payload.mesa.codigo : '';
    const mesaNombre = payload.mesa && hasValue(payload.mesa.nombre) ? payload.mesa.nombre : null;
    target.println(`Mesa: ${mesaNombre ? `${codigoMesa} - ${mesaNombre}` : codigoMesa}`);

    const { fecha, hora } = formatFechaHora(payload.fecha);
    target.println(hora ? `Fecha: ${fecha}   Hora: ${hora}` : `Fecha: ${fecha}`);
    target.println(`Orden #${payload.ordenId}`);
    if (hasValue(payload.mozoNombre)) {
        target.println(`Mozo: ${payload.mozoNombre}`);
    }
    if (hasValue(payload.numero)) {
        target.println(`Comanda #${payload.numero}`);
    }
    if (esCancelacion && hasValue(payload.comandaOriginalId)) {
        target.println(`Origen #${payload.comandaOriginalId}`);
    }
    if (payload.observaciones) {
        wrapPrint(target, payload.observaciones, { prefix: 'Obs: ' });
    }

    target.drawLine();

    const items = Array.isArray(payload.items) ? payload.items : [];
    items.forEach((item, index) => {
        target.bold(true);
        wrapPrint(target, `${item.cantidad} x ${item.productoNombre}`);
        target.bold(false);

        const variaciones = Array.isArray(item.variaciones) ? item.variaciones : [];
        variaciones.forEach((variacion) => {
            wrapPrint(target, variacion, { prefix: '   > ' });
        });

        if (item.observacion) {
            wrapPrint(target, item.observacion, { prefix: '   Obs: ' });
        }

        if (index < items.length - 1) {
            target.newLine();
        }
    });

    target.newLine();
    if (esCancelacion) {
        target.alignCenter();
        target.bold(true);
        target.println('*** ANULADO ***');
        target.bold(false);
    }
    target.drawLine();
    target.newLine();
};

const printComanda = async (payload, tipo) => {
    try {
        printer.clear();
        buildComandaTicket(printer, payload, tipo);
        printer.cut();

        const printerConnected = await printer.isPrinterConnected();
        if (!printerConnected) {
            printer.clear();
            return false;
        }

        await printer.execute();
        printer.clear();
        return true;
    } catch (error) {
        printer.clear();
        throw error;
    }
};

module.exports = { buildComandaTicket, printComanda };
