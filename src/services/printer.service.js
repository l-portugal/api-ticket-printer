const printer = require('../config/printer.config');
const { base64Decode } = require('../utils/base64');
const printTicket = require('../utils/printTicket');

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

const printerStatus = async () => {
    try {
        const printerConnected = await printer.isPrinterConnected();
        return printerConnected;
    } catch (error) {
        throw error;
    }
}

module.exports = { printData, printerStatus }