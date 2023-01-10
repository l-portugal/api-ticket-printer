const ThermalPrinter = require("node-thermal-printer").printer;
const PrinterTypes = require("node-thermal-printer").types;

let printer = new ThermalPrinter({
    type: process.env.PRINTER_TYPE === 'EPSON'
        ? PrinterTypes.EPSON
        : PrinterTypes.STAR,// Printer type: 'star' or 'epson'
    interface: 'tcp://' + process.env.PRINTER_IP, // Printer interface
    characterSet: 'SLOVENIA', // Printer character set - default: SLOVENIA
    removeSpecialCharacters: true, // Removes special characters - default: false
    lineCharacter: "=", // Set character for lines - default: "-"
    options: { // Additional options
        timeout: 5000 // Connection timeout (ms) [applicable only for network printers] - default: 3000
    }
});

module.exports = printer;