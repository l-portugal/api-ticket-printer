const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);
const isNullableNumber = (value) => value === null || isNumber(value);
const isNullableString = (value) => value === null || typeof value === 'string';
const isOptionalNullableString = (value) => value === undefined || isNullableString(value);

const isIsoDate = (value) => {
    if (!isNonEmptyString(value)) return false;

    const trimmed = value.trim();
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (dateOnly) {
        const [, year, month, day] = dateOnly;
        const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
        return date.getUTCFullYear() === Number(year)
            && date.getUTCMonth() === Number(month) - 1
            && date.getUTCDate() === Number(day);
    }

    return trimmed.includes('T') && !Number.isNaN(Date.parse(trimmed));
};

const validateMesa = (mesa) => {
    if (!mesa || typeof mesa !== 'object' || Array.isArray(mesa)) {
        return 'mesa es requerido y debe ser un objeto';
    }
    if (!isNumber(mesa.id)) {
        return 'mesa.id es requerido y debe ser numérico';
    }
    if (!isNonEmptyString(mesa.codigo)) {
        return 'mesa.codigo es requerido';
    }
    if (mesa.nombre !== undefined && mesa.nombre !== null && typeof mesa.nombre !== 'string') {
        return 'mesa.nombre debe ser texto o null';
    }
    return null;
};

const validateItems = (items) => {
    if (!Array.isArray(items) || items.length === 0) {
        return 'items debe ser un array con al menos un ítem';
    }

    for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        const prefix = `items[${index}]`;

        if (!item || typeof item !== 'object') {
            return `${prefix} es inválido`;
        }
        if (!isNullableNumber(item.ordenDetalleId)) {
            return `${prefix}.ordenDetalleId debe ser numérico o null`;
        }
        if (!isNumber(item.cantidad) || item.cantidad <= 0) {
            return `${prefix}.cantidad es requerido y debe ser mayor a 0`;
        }
        if (!isNonEmptyString(item.productoNombre)) {
            return `${prefix}.productoNombre es requerido`;
        }
        if (!isNumber(item.montoUnitario)) {
            return `${prefix}.montoUnitario es requerido y debe ser numérico`;
        }
        if (!isOptionalNullableString(item.observacion)) {
            return `${prefix}.observacion debe ser texto o null`;
        }
        if (item.variaciones !== undefined && item.variaciones !== null) {
            if (!Array.isArray(item.variaciones)) {
                return `${prefix}.variaciones debe ser un array`;
            }
            for (let vIndex = 0; vIndex < item.variaciones.length; vIndex += 1) {
                if (!isNonEmptyString(item.variaciones[vIndex])) {
                    return `${prefix}.variaciones[${vIndex}] debe ser texto`;
                }
            }
        }
    }

    return null;
};

const validateComandaPayload = (payload, tipoEsperado) => {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return 'El payload debe ser un objeto JSON';
    }

    const tiposValidos = ['pedido', 'cancelacion'];
    if (!tiposValidos.includes(payload.tipo)) {
        return `tipo es requerido y debe ser uno de: ${tiposValidos.join(', ')}`;
    }
    if (payload.tipo !== tipoEsperado) {
        return `tipo '${payload.tipo}' no corresponde a este endpoint (esperado '${tipoEsperado}')`;
    }

    if (!isNullableNumber(payload.comandaId)) {
        return 'comandaId debe ser numérico o null';
    }
    if (!isNullableNumber(payload.numero)) {
        return 'numero debe ser numérico o null';
    }

    const mesaError = validateMesa(payload.mesa);
    if (mesaError) {
        return mesaError;
    }

    if (!isNumber(payload.ordenId)) {
        return 'ordenId es requerido y debe ser numérico';
    }
    if (!isNullableString(payload.mozoNombre)) {
        return 'mozoNombre debe ser texto o null';
    }
    if (!isIsoDate(payload.fecha)) {
        return 'fecha es requerida y debe ser una fecha ISO válida';
    }
    if (!isOptionalNullableString(payload.observaciones)) {
        return 'observaciones debe ser texto o null';
    }
    if (tipoEsperado === 'cancelacion' && payload.comandaOriginalId !== undefined && payload.comandaOriginalId !== null && !isNumber(payload.comandaOriginalId)) {
        return 'comandaOriginalId debe ser numérico';
    }

    return validateItems(payload.items);
};

module.exports = { validateComandaPayload };
