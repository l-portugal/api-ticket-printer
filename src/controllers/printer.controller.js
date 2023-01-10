const { printData, printerStatus } = require('../services/printer.service');

const print = async (req, res, next) => {
    try {
        const { dataPrint } = req.params;
        const printResult = await printData(dataPrint);
        response = {
            statusCode: res.statusCode,
            status: printResult ? 'ok' : 'error',
            result: printResult
        }
        res.json(response);
    } catch (error) {
        next(new Error(error));
    }
}

const status = async (req, res, next) => {
    try {
        const status = await printerStatus();
        const response = {
            statusCode: res.statusCode,
            status: 'ok',
            printerStatus: status,
        }
        res.json(response);
    } catch (error) {
        next(new Error(error));
    }
}

module.exports = { print, status }