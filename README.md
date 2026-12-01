# Administrador de Turnos - Servicios Médicos

## Descripción

Proyecto que implementa una API REST con Node.js y Express para gestionar servicios médicos y reservas de turnos. La aplicación utiliza módulos ES (ESM) y persistencia de datos mediante archivos JSON, utilizando `fs/promises` de Node.js.

El sistema administra dos recursos principales:

* **Services:** permite gestionar los servicios médicos disponibles.
* **Bookings:** permite crear reservas y asociar servicios a cada reserva.

Los datos se almacenan localmente en archivos JSON, por lo que se conservan al reiniciar el servidor.

## Tecnologías utilizadas

* Node.js
* Express
* JavaScript (ES Modules)
* FileSystem (`fs/promises`)
* dotenv
* Bruno para pruebas de API

## Requisitos previos

* Node.js
* npm

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/jaracj/Backend1_Coderhouse.git
```

2. Ingresar a la carpeta del proyecto:
```bash
cd Backend1_Coderhouse
```

3. Instalar las dependencias:
```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto basado en `.env.example`, con el siguiente contenido:
```env
PORT=8080
NODE_ENV=development
```

## Ejecución

Para iniciar la aplicación en modo desarrollo:
```bash
npm run dev
```

Para iniciar la aplicación:
```bash
npm start
```

El servidor estará disponible en:
```text
http://localhost:8080
```

## Variables de entorno

* `PORT`: puerto en el que trabajará la aplicación.
* `NODE_ENV`: entorno de ejecución.

## Recurso: Services

Cada servicio tiene la siguiente estructura:

```json
{
  "id": 1,
  "name": "Consulta Médica",
  "description": "Consulta general con médico clínico",
  "duration": 30,
  "price": 5000,
  "category": "Medicina Clínica",
  "available": true
}
```

### Endpoints de Services

**Base URL:** `http://localhost:8080/api/services`

- `GET` - `/` | Obtiene todos los servicios. Admite filtros por categoría y disponibilidad. | `200` |
- `GET` - `/:sid` | Obtiene un servicio por su ID. | `200`, `404` |
- `POST` - `/` | Crea un nuevo servicio. El ID se genera automáticamente. | `201`, `400` |
- `PUT` - `/:sid` | Actualiza un servicio existente sin modificar el ID. | `200`, `400`, `404` |
- `DELETE` - `/:sid` | Elimina un servicio por su ID. | `200`, `404` |

## Recurso: Bookings

Cada reserva tiene la siguiente estructura:

```json
{
  "id": 1,
  "clientName": "Gonzalo Jara",
  "clientEmail": "cliente@email.com",
  "date": "2026-12-15",
  "time": "10:30",
  "status": "pending",
  "services": [
    {
      "service": 1,
      "quantity": 2
    }
  ]
}
```

* El ID de la reserva se genera automáticamente.
* El array `services` almacena los servicios asociados a cada reserva, utilizando el ID del servicio y su cantidad.

### Endpoints de Bookings

**Base URL:** `http://localhost:8080/api/bookings`

- `POST` - `/` | Crea una nueva reserva. Puede iniciarse con `services` vacío. | `201`, `400` |
- `GET` - `/:bid` | Obtiene una reserva por su ID. | `200`, `404` |
- `POST` - `/:bid/services/:sid` | Agrega un servicio a una reserva existente. | `200`, `404` |

### Funcionamiento de los servicios en las reservas

Al agregar un servicio a una reserva:
* Si el servicio todavía no está asociado, se agrega con `quantity: 1`.
* Si el mismo servicio se agrega nuevamente, se incrementa su cantidad.
* Se valida que la reserva y el servicio existan antes de realizar la operación. De esta manera se evita duplicar registros del mismo servicio dentro de una reserva.

## Persistencia de datos

La aplicación utiliza `fs/promises` para leer y escribir información en archivos JSON. Los archivos utilizados son:

* `src/data/services.json`: almacena los servicios.
* `src/data/bookings.json`: almacena los reservas.

Los datos se mantienen disponibles después de reiniciar el servidor, sin necesidad de utilizar una base de datos externa.

## Pruebas de la API

Se utilizó **Bruno** para realizar las pruebas de los endpoints. Se verificaron las siguientes operaciones:

* Consulta, creación, actualización y eliminación de servicios.
* Creación y consulta de reservas.
* Asociación de servicios a reservas.
* Incremento de cantidad cuando se agrega un servicio repetido.
* Validación de servicios y reservas inexistentes.
* Persistencia de los datos después de reiniciar el servidor.
