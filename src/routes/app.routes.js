const printerRoutes = require('./printer.routes.js');

const routePrefix = '/printer/api/v1';

module.exports = function (app) {
    app.use(`${routePrefix}/`, printerRoutes);
};