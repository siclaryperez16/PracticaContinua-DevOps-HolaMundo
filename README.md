# Práctica Continua DevOps - Hola Mundo

## Descripción

Este proyecto consiste en desarrollar una aplicación web sencilla utilizando Node.js y Express, e implementar un proceso de integración y despliegue continuo (CI/CD) mediante GitHub Actions y Docker.

El objetivo es automatizar la construcción y publicación de una imagen Docker en Docker Hub y posteriormente desplegar la aplicación en Render.

## Tecnologías utilizadas

- Node.js
- Express
- Docker
- Docker Hub
- GitHub Actions
- Git y GitHub
- Render

## Funcionamiento

El proceso de automatización funciona de la siguiente manera:

1. Se realizan cambios en el proyecto.
2. Se suben los cambios al repositorio de GitHub mediante `git push`.
3. GitHub Actions detecta los cambios y ejecuta automáticamente el workflow.
4. Se construye la imagen Docker de la aplicación.
5. La imagen se publica en Docker Hub con la etiqueta `latest`.
6. La aplicación se despliega en Render utilizando la imagen Docker publicada.

## Estructura del proyecto

```text
PracticaContinua-DevOps-HolaMundo/
│
├── .github/
│   └── workflows/
│       └── alerta.yml
│
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
└── README.md
```

## Ejecución con Docker

Para descargar la imagen publicada en Docker Hub:

```bash
docker pull siclaryperez16/hola-mundo-devops:latest
```

Para ejecutar el contenedor:

```bash
docker run --rm siclaryperez16/hola-mundo-devops:latest
```

Al ejecutarse correctamente, se muestra el mensaje:

```text
Servidor ejecutándose en el puerto 3000
```

## Automatización con GitHub Actions

El workflow se encuentra en:

`.github/workflows/`

La automatización se ejecuta cuando se realiza un `push` a la rama `main`.

El workflow se encarga de construir la imagen Docker y publicarla en Docker Hub.

## Despliegue en Render

La aplicación también se encuentra desplegada en Render, donde puede accederse públicamente mediante el siguiente enlace:

[https://hola-mundo-devops-be0f.onrender.com/](https://hola-mundo-devops-be0f.onrender.com/)

La aplicación muestra un mensaje de bienvenida y utiliza el puerto proporcionado mediante la variable de entorno `PORT`.

## Resultados obtenidos

Durante el desarrollo de esta práctica se comprobó lo siguiente:

- El workflow de GitHub Actions se ejecutó correctamente con estado **Success**.
- La imagen Docker se construyó y publicó en Docker Hub.
- Se descargó la imagen utilizando `docker pull`.
- Se ejecutó el contenedor correctamente utilizando `docker run`.
- La aplicación quedó desplegada y accesible mediante Render.


Con esta práctica pude conocer y aplicar conceptos de DevOps, utilizando herramientas que permiten automatizar parte del proceso de desarrollo y despliegue de una aplicación.

También pude comprobar cómo una aplicación desarrollada con Node.js puede empaquetarse en Docker, publicarse en Docker Hub y desplegarse en Render, facilitando que otras personas puedan acceder a ella mediante Internet.

---

Siclary Noemí Pérez Ramírez 2025-1066
Desarrollo de Software

