const ThermalPrinter = require("node-thermal-printer").printer;
const PrinterTypes = require("node-thermal-printer").types;

const printerType = process.env.PRINTER_TYPE || 'EPSON';

let printer = new ThermalPrinter({
    type: printerType === 'EPSON'
        ? PrinterTypes.EPSON
        : PrinterTypes.STAR, // Printer type: 'star' or 'epson'
    interface: process.env.PRINTER_NAME
        ? 'printer:' + process.env.PRINTER_NAME
        : 'tcp://' + process.env.PRINTER_IP,
    driver: process.env.PRINTER_NAME ? require('printer') : '',
    characterSet: 'SLOVENIA', // Printer character set - default: SLOVENIA
    removeSpecialCharacters: process.env.PRINTER_REMOVE_SPECIAL_CHARS === 'true', // Conserva acentos/ñ por defecto (á, é, ñ)
    lineCharacter: "=", // Set character for lines - default: "-"
    options: { // Additional options
        timeout: 5000 // Connection timeout (ms) [applicable only for network printers] - default: 3000
    }
});

module.exports = printer;
