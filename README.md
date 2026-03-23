# TallerNestCrud

API REST para gestión de inventario de una tienda de instrumentos musicales, desarrollada con NestJS.

## Requisitos

- Node.js v18+
- npm
- NestJS CLI (`npm install -g @nestjs/cli`)

## Instalación

```bash
nest new TallerNestCrud
cd TallerNestCrud
npm install class-validator class-transformer
```

## Ejecución

```bash
npm run start:dev
```

La API queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/instruments` | Retorna todos los instrumentos |
| GET | `/instruments/:id` | Retorna un instrumento por ID |
| POST | `/instruments` | Crea un nuevo instrumento |
| PUT | `/instruments/:id` | Actualiza un instrumento por ID |
| DELETE | `/instruments/:id` | Elimina un instrumento por ID |

## Ejemplo de cuerpo (POST / PUT)

```json
{
  "nombre": "Guitarra Fender",
  "tipo": "Cuerdas",
  "precio": 1500000,
  "stock": 5
}
```

## Estructura del proyecto

```
├── main.ts
├── app.module.ts
└── instruments/
    ├── instrument.interface.ts
    ├── instruments.controller.ts
    ├── instruments.service.ts
    ├── instruments.module.ts
    └── dto/
        ├── create-instrument.dto.ts
        └── update-instrument.dto.ts
```
