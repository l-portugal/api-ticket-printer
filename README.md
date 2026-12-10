## GET /printer/api/v1/status

Obtener estado de la impresora: true (conectado) / false (no conectado)

Response: 
```
{
  "statusCode": 200,
  "status": "ok",
  "printerStatus": true
}
```

## POST /printer/api/v1/print/<base64_json>

Genera un trabajo de impresion en impresora termica, según datos recibidos, codificado en base46.

Ejemplo de JSON (antes de codificar en base64)

```
{
    "reimpresion": false,
    "titulo": "NEGOCIO DE PRUEBA",
    "razonSocial": "NEGOCIO DE PRUEBA SA",
    "cuit": "30-11111111-3",
    "ingresosBrutos": "000-0000001-3",
    "direccion": "RIVADAVIA 1060- LA RIOJA",
    "inicioActividades": "01/10/2021",
    "responsabilidad": "IVA RESPONSABLE INSCRIPTO",
    "cliente": {
        "nombre": "Juan Perez SRL",
        "tipoDocumentoId": 80,
        "tipoDocumento": "CUIT",
        "documentoNro": "30710940327",
        "domicilio": "Calle falsa 123",
        "responsabilidadIVA": "IVA RESPONSABLE INSCRIPTO"
    },
    "comprobanteTipo": 1,
    "comprobanteDesc": "FACTURA A",
    "comprobanteNumero": 116,
    "puntoVenta": 4,
    "fecha": "09/01/2023",
    "hora": "12:41",
    "items": [
        {
        "desc": "Producto ejemplo 1",
        "cant": 1,
        "tipoIvaId": 5,
        "ivaValor": 21,
        "precioNeto": 371.9,
        "importeIva": 78.1,
        "precioFinal": 450
        },
        {
        "desc": "Producto ejemplo 2",
        "cant": 1,
        "tipoIvaId": 4,
        "ivaValor": 10.5,
        "precioNeto": 542.99,
        "importeIva": 57.01,
        "precioFinal": 600
        }
    ],
    "cae": "73023074616914",
    "vencimiento_cae": "19/01/2023",
    "importeIva21": 78.1,
    "importeIva27": null,
    "importeIva105": 57.01,
    "importeIva5": null,
    "importeIva25": null,
    "importeNeto": 914.89,
    "importeNetoTotal": 1050
}
```

#### Solicitud de ejemplo:

```
POST /printer/api/v1/print/ewogICAgInJlaW1wcmVzaW9uIjogdHJ1ZSwKICAgICJ0aXR1bG8iOiAiSEVMQURFUklBIExBUyBNQUxWSU5BUyIsCiAgICAicmF6b25Tb2NpYWwiOiAiTEFTIE1BTFZJTkFTIFNSTCIsCiAgICAiY3VpdCI6ICIzMC03MTU3NTQxNy0zIiwKICAgICJpbmdyZXNvc0JydXRvcyI6ICIwMDAtMDU3NTIyLTMiLAogICAgImRpcmVjY2lvbiI6ICJCVUVOT1MgQUlSRVMgMjU3IC0gTEEgUklPSkEiLAogICAgImluaWNpb0FjdGl2aWRhZGVzIjogIjAxLzEwLzIwMTgiLAogICAgInJlc3BvbnNhYmlsaWRhZCI6ICJJVkEgUkVTUE9OU0FCTEUgSU5TQ1JJUFRPIiwKICAgICJjbGllbnRlIjogewogICAgICAibm9tYnJlIjogIkp1YW4gUGVyZXogU1JMIiwKICAgICAgInRpcG9Eb2N1bWVudG9JZCI6IDgwLAogICAgICAidGlwb0RvY3VtZW50byI6ICJDVUlUIiwKICAgICAgImRvY3VtZW50b05ybyI6ICIzMDcxMDk0MDMyNyIsCiAgICAgICJkb21pY2lsaW8iOiAiQ2FsbGUgZmFsc2EgMTIzIiwKICAgICAgInJlc3BvbnNhYmlsaWRhZElWQSI6ICJJVkEgUkVTUE9OU0FCTEUgSU5TQ1JJUFRPIgogICAgfSwKICAgICJjb21wcm9iYW50ZVRpcG8iOiAxLAogICAgImNvbXByb2JhbnRlRGVzYyI6ICJGQUNUVVJBIEEiLAogICAgImNvbXByb2JhbnRlTnVtZXJvIjogMTE2LAogICAgInB1bnRvVmVudGEiOiA0LAogICAgImZlY2hhIjogIjA5LzAxLzIwMjMiLAogICAgImhvcmEiOiAiMTI6NDEiLAogICAgIml0ZW1zIjogWwogICAgICB7CiAgICAgICAgImRlc2MiOiAiSGVsYWRvIGN1Y3VydWNobyAxIHNhYm9yIiwKICAgICAgICAiY2FudCI6IDEsCiAgICAgICAgInRpcG9JdmFJZCI6IDUsCiAgICAgICAgIml2YVZhbG9yIjogMjEsCiAgICAgICAgInByZWNpb05ldG8iOiAzNzEuOSwKICAgICAgICAiaW1wb3J0ZUl2YSI6IDc4LjEsCiAgICAgICAgInByZWNpb0ZpbmFsIjogNDUwCiAgICAgIH0sCiAgICAgIHsKICAgICAgICAiZGVzYyI6ICJDT05PIDIgU0FCT1JFUyIsCiAgICAgICAgImNhbnQiOiAxLAogICAgICAgICJ0aXBvSXZhSWQiOiA0LAogICAgICAgICJpdmFWYWxvciI6IDEwLjUsCiAgICAgICAgInByZWNpb05ldG8iOiA1NDIuOTksCiAgICAgICAgImltcG9ydGVJdmEiOiA1Ny4wMSwKICAgICAgICAicHJlY2lvRmluYWwiOiA2MDAKICAgICAgfQogICAgXSwKICAgICJjYWUiOiAiNzMwMjMwNzQ2MTY5MTQiLAogICAgInZlbmNpbWllbnRvX2NhZSI6ICIxOS8wMS8yMDIzIiwKICAgICJpbXBvcnRlSXZhMjEiOiA3OC4xLAogICAgImltcG9ydGVJdmEyNyI6IG51bGwsCiAgICAiaW1wb3J0ZUl2YTEwNSI6IDU3LjAxLAogICAgImltcG9ydGVJdmE1IjogbnVsbCwKICAgICJpbXBvcnRlSXZhMjUiOiBudWxsLAogICAgImltcG9ydGVOZXRvIjogOTE0Ljg5LAogICAgImltcG9ydGVOZXRvVG90YWwiOiAxMDUwCiAgfQ==
```

## Comanda de cocina y cancelación

Los payloads JSON UTF-8 se envían como **base64url** (RFC 4648 §5: `+`→`-`, `/`→`_`, sin `=`), en el path.
El endpoint del ticket (`POST /print/{base64}`) no se modifica.

### POST /printer/api/v1/print/comanda/<base64url>

Imprime la comanda de cocina. Payload:

```json
{
  "tipo": "pedido",
  "comandaId": null,
  "numero": null,
  "mesa": { "id": 12, "codigo": "M12", "nombre": "Ventana" },
  "ordenId": 456,
  "mozoNombre": "Lucas Portugal",
  "fecha": "2026-12-10T16:45:00-03:00",
  "observaciones": null,
  "items": [
    {
      "ordenDetalleId": 9001,
      "cantidad": 2,
      "productoNombre": "Milanesa napolitana",
      "montoUnitario": 4500,
      "observacion": "sin cebolla",
      "variaciones": ["Con papas fritas", "Jugoso"]
    }
  ]
}
```

> `comandaId`, `numero` y `mozoNombre` aceptan `null` (la primera impresión desde pendientes
> puede no tener comanda confirmada). `fecha` es ISO: se derivan fecha y hora en horario local;
> también se acepta date-only `YYYY-MM-DD` (se imprime sin hora).

### POST /printer/api/v1/print/comanda/cancelacion/<base64url>

Imprime la cancelación (ítems anulados). Payload:

```json
{
  "tipo": "cancelacion",
  "comandaId": null,
  "numero": null,
  "comandaOriginalId": 123,
  "mesa": { "id": 12, "codigo": "M12", "nombre": null },
  "ordenId": 456,
  "mozoNombre": null,
  "fecha": "2026-12-10T16:50:00-03:00",
  "items": [
    {
      "ordenDetalleId": 9001,
      "cantidad": 1,
      "productoNombre": "Milanesa napolitana",
      "montoUnitario": 4500,
      "observacion": "sin cebolla",
      "variaciones": ["Con papas fritas"]
    }
  ]
}
```

> `comandaOriginalId` es opcional y hoy el backend no lo envía.

### Ejemplo de envío (frontend)

```js
const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
await fetch(`${base}/print/comanda/${b64}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }
});
```

### Respuestas

| HTTP | Body |
| ---- | ---- |
| 200 | `{ "statusCode": 0, "status": "ok", "printerStatus": true }` |
| 400 | `{ "statusCode": 2, "status": "invalid_payload", "message": "..." }` |
| 409 | `{ "statusCode": 1, "status": "printer_not_available", "printerStatus": false }` |
| 500 | `{ "statusCode": 3, "status": "print_error", "message": "..." }` |

### Acentos / ñ

Por defecto se conservan acentos y ñ. Para volver al comportamiento anterior (removerlos) definir
`PRINTER_REMOVE_SPECIAL_CHARS=true` en el entorno.
