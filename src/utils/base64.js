const base64Decode = (data) => {
    let buff = new Buffer.from(data, 'base64');
    let decoded = buff.toString('utf8');
    return decoded;
}

const base64Encode = (data) => {
    let buff = new Buffer.from(data);
    let encoded = buff.toString('base64');
    return encoded;
}

// Decodifica base64url (RFC 4648 §5): reemplaza -/_ por +//, agrega padding y decodifica UTF-8.
const base64UrlDecode = (data) => {
    const normalized = String(data)
        .replace(/-/g, '+')
        .replace(/_/g, '/')
        .replace(/=+$/, '');
    const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    let buff = Buffer.from(normalized + padding, 'base64');
    return buff.toString('utf8');
}

module.exports = { base64Decode, base64Encode, base64UrlDecode }