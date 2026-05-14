const printer = require('../config/printer.config');

const generateVoucherQr = require('../utils/qr');

module.exports = printTicket = async (ticketData) => {
    const {
        reimpresion,
        titulo,
        razonSocial,
        cuit,
        ingresosBrutos,
        direccion,
        inicioActividades,
        responsabilidad,
        cliente,
        comprobanteTipo,
        comprobanteDesc,
        puntoVenta,
        comprobanteNumero,
        fecha,
        hora,
        qr,
        items,
        cae,
        vencimiento_cae,
        importeIva21,
        importeIva27,
        importeIva105,
        importeIva5,
        importeIva25,
        importeNeto,
        importeNetoTotal,
        numero_orden,
        medioPago,
    } = ticketData;

    printer.alignCenter();
    printer.bold(true);

    // #### INICIO REIMPRESION ####
    if (reimpresion) {
        printer.println('REIMPRESION');
        printer.newLine();
    }

    // #### Encabezado ####
    printer.println(titulo.toUpperCase());
    printer.bold(false);
    printer.alignLeft();
    printer.println(razonSocial.toUpperCase());
    printer.println('CUIT Nro: ' + cuit);
    printer.println('Ing. Brutos: ' + ingresosBrutos.toUpperCase());
    printer.println('Dirección: ' + direccion.toUpperCase());
    printer.println('Inicio de Actividades: ' + inicioActividades);
    printer.println(responsabilidad);

    if(cae !== 'x'){
        // #### Datos Comprobante ####
        printer.newLine();
        // Comprobantes A
        // if (comprobanteTipo === 1 || comprobanteTipo === 2 || comprobanteTipo === 3) 
        printer.drawLine();
        printer.alignCenter();
        printer.println(`Cod. ${String(comprobanteTipo).padStart(3, 0)} - ${comprobanteDesc}`);
        printer.println(`P.V. Nro. ${String(puntoVenta).padStart(5, 0)} - Nro. ${String(comprobanteNumero).padStart(8, 0)}`);
        printer.newLine();
        printer.tableCustom([
            { text: 'Fecha ' + fecha, align: 'LEFT', width: 0.5 },
            { text: 'Hora ' + hora, align: 'RIGHT', width: 0.5 },
        ]);
        // Comprobantes A
        // if (comprobanteTipo === 1 || comprobanteTipo === 2 || comprobanteTipo === 3) printer.drawLine();
        printer.drawLine();
        // #### Datos Cliente ####
        printer.newLine();
        printer.alignLeft();
        printer.println(cliente.nombre.toUpperCase());
        if (cliente.nombre.toUpperCase() !== 'CONSUMIDOR FINAL') {
            if (cliente.documentoNro > 0) printer.println(`${cliente.tipoDocumento} Nro.: ${cliente.documentoNro}`);
            printer.println(cliente.responsabilidadIVA.toUpperCase());
            printer.println(cliente.domicilio.toUpperCase());
        }

        printer.newLine();
    }else{
        // #### Datos Comprobante ####
        printer.newLine();
        printer.drawLine();
        printer.alignCenter();
        printer.println(`P.V. Nro. 00000 - Nro. 00000000`);
        printer.newLine();
        printer.tableCustom([
            { text: 'Fecha ' + fecha, align: 'LEFT', width: 0.5 },
            { text: 'Hora ' + hora, align: 'RIGHT', width: 0.5 },
        ]);
    }
    // ### Nro de orden / pedido
    if (numero_orden) {
        printer.drawLine();
        printer.alignCenter();
        printer.println('Orden # ' + numero_orden);
    }

    // ####  Items de comprobante ####
    printer.drawLine();
    printer.alignLeft();
    printer.println('Cant.| Descripcion | (%IVA) [%BI] | IMPORTE');
    printer.drawLine();

    //Comprobantes B
    if (comprobanteTipo === 6 || comprobanteTipo === 7 || comprobanteTipo === 8 || comprobanteTipo === 11 || comprobanteTipo === 12 || comprobanteTipo === 13) {
        items.map((item) => {
            printer.tableCustom([
                { text: item.cant, align: "LEFT", width: 0.10 },
                { text: item.desc.substring(0, 20), align: "LEFT", width: 0.7 },
                { text: item.precioFinal, align: "CENTER", width: 0.20 },
            ]);
            if(item.variaciones.length > 0){
                item.variaciones.map((item)=>{
                    printer.tableCustom([
                        { text: ' >', align: "LEFT", width: 0.10 },
                        { text: item.desc.substring(0, 50), align: "LEFT", width: 0.7 },
                    ]);
                });
                printer.newLine()
            }
        
        })
    }

    //Comprobantes A -> Discrimina IVA
    if (comprobanteTipo === 1 || comprobanteTipo === 2 || comprobanteTipo === 3) {
        items.map((item) => {
            printer.tableCustom([
                { text: item.cant, align: "LEFT", width: 0.1 },
                { text: item.desc.substring(0, 20), align: "LEFT", width: 0.5 },
                { text: `(${item.ivaValor})`, align: "LEFT", width: 0.2 },
                { text: item.precioNeto, align: "LEFT", width: 0.2 },
            ]);
            if(item.variaciones.length > 0){
                item.variaciones.map((item)=>{
                    printer.tableCustom([
                        { text: ' >', align: "LEFT", width: 0.10 },
                        { text: item.desc.substring(0, 50), align: "LEFT", width: 0.7 },
                    ]);
                });
                printer.newLine()
            }
        
        })

        //Total NETO
        printer.newLine();
        printer.leftRight("SUBTOT. IMP. NETO GRAVADO", importeNeto);

        //Total IVA
        printer.newLine();
        if (importeIva5) printer.leftRight("Alicuota 5% ", importeIva5);
        if (importeIva105) printer.leftRight("Alicuota 10.5% ", importeIva105);
        if (importeIva21) printer.leftRight("Alicuota 21% ", importeIva21);
        if (importeIva25) printer.leftRight("Alicuota 25% ", importeIva25);
        if (importeIva27) printer.leftRight("Alicuota 27% ", importeIva27);
    }

    // #### Total venta ####
    printer.newLine();
    printer.bold(true);
    printer.setTextDoubleHeight();
    printer.tableCustom([
        { text: 'TOTAL', align: 'CENTER', width: 0.5 },
        { text: '$ ' + importeNetoTotal, align: 'CENTER', width: 0.5 },
    ]);
    printer.bold(false);
    printer.setTextNormal();

    // #### Forma de Pago ####
    if(medioPago){
        printer.newLine();
        printer.alignCenter();
        printer.println('Forma de Pago: ' + medioPago)
    }

    // #### Codigo QR AFIP ####
    printer.newLine();
    printer.alignCenter();
    if (qr) {
        printer.printQR(qr);
    } else {
        const qrCode = await generateVoucherQr(ticketData);
        printer.printQR(qrCode);
    }

    if(cae !== 'x'){
    // #### CAE / Vto ####
    printer.newLine();
    printer.tableCustom([
        { text: 'CAE ' + cae, align: 'LEFT', width: 0.5 },
        { text: 'Vto CAE ' + vencimiento_cae, align: 'RIGHT', width: 0.5 },
    ]);
    }
    if(cae !== 'x'){
        // #### Branding
        printer.newLine();
        printer.alignCenter();
        printer.println('Nubecenter V: 1.0');
    }

    // #### FIN REIMPRESION ####
    printer.newLine();
    if (reimpresion) {
        printer.alignCenter();
        printer.bold(true);
        printer.println('FIN REIMPRESION');
        printer.bold(false);
    }

    printer.cut();

    try {
        const printerConnected = await printer.isPrinterConnected();
        if (printerConnected) {
            let execute = await printer.execute()
            await printer.clear();
            console.log("Print done!");
            return true;
        } else {
            await printer.clear();
            console.error("Printer not connected");
            return false;
        }
    } catch (error) {
        await printer.clear();
        console.error("Print failed:", error);
        return false;
    }

}