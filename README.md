# PeopleApp

## Descripción
PeopleApp es una aplicación web desarrollada con **Angular v19** y **Angular Material v19** para la gestión de Clientes y Paises.

## Tecnologías Utilizadas
- **Angular v19**: Framework frontend para la construcción de aplicaciones web dinámicas.
- **Angular Material v19**: Biblioteca de componentes UI para mejorar la experiencia de usuario.
- **TypeScript**: Lenguaje de programación que extiende JavaScript con tipado estático.
- **SCSS/CSS**: Para la estilización y diseño responsivo.
- **HTTP Client**: Para la comunicación con servicios backend.

## Estructura del Proyecto
```
app/
│── components/                    # Componentes de la aplicación
│   ├── clientes-detalle           # Permite la modificacion y eliminacion de clientes
│   ├── clientes-listado           # Permite la consulta de los clientes
│   ├── clientes-nuevo             # Permite la creación de un nuevo cliente
│   ├── dashboard                  # Pagina principal de la aplicacion, para la integracion de un Dashboard
│   ├── login                      # Pagina de login. Para entrar a la aplicación
│   ├── navigation                 # Pagina con el menú principal
│   ├── paises-detalle             # Permite la modificacion y eliminacion de países
│   ├── paises-listado             # Permite la consulta de países
│   ├── paises-nuevo               # Permite la creación de una nuevo país
│── models/                        # Modelos de datos
│   ├── cliente-create.model.ts    # Modelo para la creacion de clientes
│   ├── cliente-update.model.ts    # Modelo para la consulta y modificación de clientes
│   ├── pais.model.ts              # Modelo para el CRUD de países
│── services/                      # Servicios para gestionar datos
│   ├── auth                       # Servicio para gestionar la autenticación del usuario
│   ├── clientes                   # Servicio para gestionar los clientes
│   ├── guards                     # Servicio para la proteccion de rutas
│   ├── paises                     # Servicio para gestionar los países
│   ├── usuarios                   # Servicio para gestionar la autenticación de usuarios
assets/
│── images/                     # Almacenamiento de imagenes
```

## Instalación y Ejecución
1. **Clonar el repositorio:**

2. **Instalar dependencias:**
   ```sh
   npm install
   ```
4. **Configurar la API:**   
   ```sh
   En app/app.config.ts. Configurar la url base de la api.
   Ejemplo:
      { provide: API_URL, useValue: 'http://localhost:5041/api' }
   ```
4. **Configurar tiempo de inactividad, para cierre de sesión:**   
   ```sh
   En app/app.config.ts. Configurar el tiempo en minutos.
   Ejemplo:
      { provide: IDLE_TIME, useValue: 5 }
   ```
4. **Ejecutar la aplicación:**
   ```sh
   ng serve
   ```

## Características Principales
- CRUD de clientes.
- CRUD de países.
- Paginación y filtrado con **Angular Material**.
- Uso de **modales y diálogos** para interacción con el usuario.
- Diseño responsivo y optimizado.
- Autenticación de usuarios con AuthService y token en localStorage.
- Protección de rutas mediante AuthGuard para controlar acceso a páginas sensibles.
- Menú lateral con submenús