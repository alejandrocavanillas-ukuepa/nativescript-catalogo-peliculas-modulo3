# Catálogo de Películas - NativeScript con Angular

Aplicación móvil multiplataforma desarrollada con **NativeScript** y **Angular** basada en la plantilla de navegación con menú lateral (`template-drawer-navigation-ng`), diseñada para gestionar, buscar y consultar un catálogo de películas.

---

## Características y Requisitos Implementados

### 1. Arquitectura y Navegación
* **Módulos y Lazy Loading:** Feature module independiente (`PeliculasModule`) con enrutamiento propio (`PeliculasRoutingModule`) cargado de forma diferida desde `AppRoutingModule`.
* **Menú Lateral (SideDrawer):** Integración de `RadSideDrawer` para navegar entre las secciones principales de la aplicación.
* **Navegación a Detalle:** Al tocar (`tap`) un elemento en el listado, se redirige a la vista de detalle mediante `RouterExtensions.navigate(['/peliculas/detail', pelicula.id])` y se permite regresar con `RouterExtensions.back()`.
* **Servicio Global:** `PeliculasService` centraliza el estado y la gestión del catálogo de películas en memoria.

### 2. Listado, Búsqueda e Interacción
* **Búsqueda en Tiempo Real con Two-Way Binding (`[()]`):** Campo de búsqueda conectado mediante `[(ngModel)]` y `(ngModelChange)` que filtra dinámicamente las películas por título.
* **ListView con FlexboxLayout:** Listado optimizado usando `<ListView>` con plantilla anidada basada en `<FlexboxLayout>` para alinear póster, metadatos y botones de acción.
* **Pull to Refresh:** Implementación del plugin `@nativescript-community/ui-pulltorefresh` (`<PullToRefresh>`) sobre el `ListView` para agregar nuevas películas al catálogo.
* **Diálogo de Acción (`Dialogs.action`):** Botón en cada tarjeta del listado que despliega un selector modal para modificar en tiempo real el atributo `genero` de la película seleccionada.
* **Notificaciones Nativa (Toast):** Mensajes informativos nativos de Android (`android.widget.Toast`) al agregar películas, actualizar géneros o marcar favoritos.

### 3. Formularios, Validación, Gestos y Animaciones
* **Formulario de Alta (`PeliculaFormComponent`):** Registro de nuevas películas con *two-way binding* (`[(ngModel)]`).
* **Validador Personalizado (`TituloValidoDirective`):** Directiva personalizada de Angular (`[tituloValido]`) implementando `Validator` y `NG_VALIDATORS` para validar la longitud mínima del título.
* **Detección de Gestos y Animaciones:** En la vista de detalle (`PeliculaDetailComponent`), el ícono de favoritos responde a gestos `doubleTap` y `longPress` ejecutando animaciones nativas (`rotate`, `scale` y `backgroundColor`).

### 4. Personalización Nativa (Android / iOS)
* **Estilos por Plataforma:** Hojas de estilo diferenciadas (`.android.css` / `.ios.css`) y lógica condicional mediante `isAndroid` de `@nativescript/core`.
* **Recursos Gráficos y Splash Screen:** Íconos personalizados en `App_Resources/Android/src/main/res/` (`movie_icon`) y pantalla de carga personalizada mediante `drawable/splash_screen.xml` y `values/styles.xml`.

---

## Estructura del Proyecto

```text
src/
└── app/
    ├── peliculas/
    │   ├── validadores/
    │   │   └── titulo-valido.directive.ts   # Directiva de validación personalizada
    │   ├── peliculas.module.ts              # Módulo de funcionalidades
    │   ├── peliculas-routing.module.ts      # Rutas internas (listado, agregar, detalle)
    │   ├── peliculas-list.component.*       # Listado con ListView, FlexboxLayout, búsqueda y PullToRefresh
    │   ├── pelicula-detail.component.*      # Detalle con gestos (doubleTap/longPress) y animaciones
    │   └── pelicula-form.component.*        # Formulario de registro con two-way binding
    └── servicios/
        └── peliculas.services.ts            # Servicio global del catálogo
App_Resources/
└── Android/src/main/res/
    ├── drawable/splash_screen.xml           # Splash screen personalizado
    └── values/styles.xml                    # Configuración de temas nativos
```

---

## Ejecución del Proyecto

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en emulador o dispositivo Android:
   ```bash
   ns run android
   ```