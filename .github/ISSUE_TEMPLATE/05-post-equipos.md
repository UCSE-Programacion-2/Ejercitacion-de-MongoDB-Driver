---
title: "Paso 5: Implementar POST /equipos"
labels: "auto-issue"
---
Debes implementar el endpoint `POST /equipos` en `server.js`.
Utiliza `collection.insertOne()` para guardar el nuevo equipo en la base de datos a partir del `req.body`.
Devuelve el objeto recién insertado junto al status `201`. Atrapa posibles errores con `try/catch`.
