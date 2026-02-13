# PacienteApp

Bienvenido a la aplicación PacienteApp. Sigue estos pasos para comenzar.

## Requisitos Previos

- Java 21 (Amazon Corretto recomendado)
- Node.js y npm
- MySQL Server

## Paso 1: Importar la Base de Datos

1. Abre MySQL Workbench o tu cliente de base de datos favorito.
2. Crea una base de datos llamada `paciente` (si no existe).
3. Importa el archivo **`Paciente\paciente_dump.sql`**.
    - Desde la terminal:

      ```bash
      mysql -u root -p paciente < Paciente\paciente_dump.sql
      ```

## Paso 2: Iniciar la Aplicación

Hemos creado un script automático para facilitar todo.

1. Haz doble clic en el archivo **`start_app.bat`**.
2. Este script hará lo siguiente automáticamente:
    - Instalará las dependencias de Node (`npm install`).
    - Iniciará el servidor Backend (Spring Boot).
    - Iniciará el servidor Frontend (React).
    - Abrirá tu navegador predeterminado en `http://localhost:5173`.

> **Nota:** Se abrirán varias ventanas de comandos. No las cierres mientras uses la aplicación.
