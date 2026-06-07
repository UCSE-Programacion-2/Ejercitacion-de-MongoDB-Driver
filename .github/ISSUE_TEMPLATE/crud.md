---
title: "Requisito: Implementar API REST con MongoDB"
labels: "auto-issue"
---
Debes implementar los siguientes endpoints en `server.js` conectándote a la base de datos `MundialDB`:
- [ ] Conexión a MongoDB con `MongoClient`.
- [ ] `GET /equipos` utilizando `collection.find()`.
- [ ] `GET /equipos/buscar?tecnico=...` utilizando `$regex`.
- [ ] `GET /equipos/:id` validando con `ObjectId`.
- [ ] `POST /equipos` utilizando `collection.insertOne()`.

Recuerda probar con `api.http` y ejecutar `npm test` antes de enviar.
