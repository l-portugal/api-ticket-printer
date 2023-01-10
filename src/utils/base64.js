const base64Decode = (data) => {
    let buff = new Buffer.from(data, 'base64');
    let decoded = buff.toString('ascii');
    return decoded;
}

const base64Encode = (data) => {
    let buff = new Buffer.from(data);
    let encoded = buff.toString('base64');
    return encoded;
}

module.exports = { base64Decode, base64Encode } 