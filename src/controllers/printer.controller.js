const { printData, printComandaData, printerStatus, PrintJobError } = require('../services/printer.service');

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

const handlePrintJob = async (req, res, tipo) => {
    try {
        const { dataPrint } = req.params;
        await printComandaData(dataPrint, tipo);
        return res.status(200).json({
            statusCode: 0,
            status: 'ok',
            printerStatus: true,
        });
    } catch (error) {
        if (error instanceof PrintJobError) {
            return res.status(error.httpStatus).json(error.body);
        }
        return res.status(500).json({
            statusCode: 3,
            status: 'print_error',
            message: error.message,
        });
    }
}

const printComanda = (req, res) => handlePrintJob(req, res, 'pedido');

const printCancelacion = (req, res) => handlePrintJob(req, res, 'cancelacion');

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

module.exports = { print, printComanda, printCancelacion, status }