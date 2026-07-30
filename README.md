# MotoSchool Peru Adventure Hub

hola lovable, Crea una plataforma web moderna, premium y totalmente responsive para **MotoSchool Perú**, un negocio dedicado a:

* Clases de manejo de motocicletas.
* Entrenamiento off-road.
* Reserva de clases.
* Venta de motocicletas.
* Renta de motocicletas.
* Experiencias y actividades para amantes de las motos.

Usa como única referencia visual y de contenido el siguiente perfil de Instagram:

https://www.instagram.com/motoschool.pe/

Analiza su identidad visual, tipo de contenido, motocicletas, fotografías, estilo de comunicación y experiencia que transmite la marca. No uses información de otras páginas web ni inventes direcciones, precios, estadísticas, instructores o datos empresariales que no se encuentren en el perfil proporcionado.

## Objetivo del proyecto

Diseñar únicamente el frontend de una plataforma que permita mostrar cómo MotoSchool podría gestionar digitalmente:

1. Reservas de clases off-road.
2. Venta de motocicletas.
3. Renta de motocicletas.
4. Experiencias y eventos.
5. Gestión visual de reservas desde un panel administrativo.

Por ahora no implementar backend, base de datos, autenticación real, pagos reales ni APIs externas.

Todos los botones y formularios deben funcionar visualmente utilizando datos simulados, estados locales, modales, alertas y navegación entre páginas.

## Tecnologías

Crear el proyecto con:

* React.
* Vite.
* TypeScript.
* Tailwind CSS.
* React Router DOM.
* Lucide React para iconos.
* Componentes reutilizables.
* Datos mock almacenados en archivos TypeScript.
* Diseño mobile-first.
* Código limpio y organizado.

No usar Next.js.

## Dirección visual

Crear una experiencia visual inspirada en el motociclismo off-road, aventura, velocidad y terrenos extremos.

La web debe sentirse:

* Premium.
* Deportiva.
* Aventurera.
* Moderna.
* Profesional.
* Enérgica.
* Con una estética cinematográfica.

Usar una paleta basada en la identidad encontrada en Instagram. En caso de que no sea completamente identificable, usar como base:

* Negro carbón.
* Blanco.
* Gris oscuro.
* Tonos arena.
* Naranja intenso como color de acción.

Usar tipografías modernas, gruesas y deportivas para títulos. Los textos deben tener excelente contraste y legibilidad.

Agregar:

* Fotografías grandes.
* Texturas de tierra o arena sutiles.
* Degradados oscuros.
* Bordes modernos.
* Sombras suaves.
* Tarjetas con imágenes.
* Microinteracciones.
* Animaciones al hacer scroll.
* Efectos hover premium.
* Transiciones fluidas.
* Secciones con composición asimétrica.
* Íconos relacionados con motos, calendario, rutas, usuarios y seguridad.

Evitar un diseño genérico de ecommerce. La web debe parecer una plataforma especializada en experiencias de motociclismo.

## Estructura general

Crear las siguientes páginas y rutas:

* `/`
* `/clases`
* `/clases/:slug`
* `/reservar`
* `/motos`
* `/motos/:slug`
* `/renta`
* `/experiencias`
* `/nosotros`
* `/contacto`
* `/login`
* `/registro`
* `/mi-cuenta`
* `/admin`
* `/admin/reservas`
* `/admin/motos`
* `/admin/clases`
* `/admin/clientes`

## Navbar

Crear un navbar moderno, fijo y responsive.

Debe incluir:

* Logo o texto de MotoSchool.
* Inicio.
* Clases.
* Reservar.
* Motos.
* Renta.
* Experiencias.
* Nosotros.
* Botón “Iniciar sesión”.
* Botón destacado “Reservar clase”.

En mobile, utilizar menú hamburguesa con animación.

Al hacer scroll, el navbar debe cambiar de transparente a fondo oscuro sólido.

## Página de inicio

### Hero principal

Crear un hero de pantalla completa utilizando imágenes inspiradas únicamente en el perfil de Instagram.

Contenido sugerido:

Título:

“Domina la moto. Conquista cualquier terreno.”

Descripción:

“Aprende, mejora tu técnica y vive la experiencia del motociclismo off-road con entrenamientos diseñados para todos los niveles.”

Botones:

* Reservar una clase.
* Explorar motocicletas.

Agregar:

* Imagen o video simulado de fondo.
* Overlay oscuro.
* Indicador animado de scroll.
* Pequeños elementos gráficos inspirados en rutas, tierra y velocidad.

### Sección de categorías principales

Mostrar tres tarjetas grandes:

1. Clases off-road.
2. Venta de motocicletas.
3. Renta de motocicletas.

Cada tarjeta debe tener:

* Imagen.
* Descripción corta.
* Botón.
* Efecto hover.
* Overlay de color.

### Sección “Elige tu experiencia”

Mostrar experiencias como:

* Primera clase.
* Entrenamiento off-road.
* Clase personalizada.
* Experiencia grupal.
* Entrenamiento para jóvenes.
* Rutas o eventos.

Usar contenido simulado cuando no exista información suficiente en Instagram.

No afirmar datos específicos. Utilizar textos demostrativos editables.

### Sección de clases destacadas

Mostrar mínimo cuatro clases con:

* Imagen.
* Nombre.
* Nivel.
* Duración.
* Modalidad.
* Precio simulado claramente marcado como demo.
* Cupos simulados.
* Botón “Ver clase”.
* Botón “Reservar”.

Ejemplos de niveles:

* Inicial.
* Intermedio.
* Avanzado.
* Todos los niveles.

### Sección de motocicletas destacadas

Crear un carrusel o grid con motos disponibles para:

* Venta.
* Renta.

Cada tarjeta debe mostrar:

* Imagen.
* Marca.
* Modelo.
* Año.
* Cilindrada.
* Tipo de uso.
* Estado.
* Precio demo.
* Etiqueta “Venta” o “Renta”.
* Botón “Ver detalles”.

### Sección “Cómo funciona”

Mostrar el proceso de reserva:

1. Elige tu clase.
2. Selecciona fecha y horario.
3. Completa tus datos.
4. Confirma tu reserva.
5. Prepárate para la experiencia.

Usar una línea de tiempo visual.

### Sección de seguridad

Crear una sección que transmita confianza.

Incluir tarjetas visuales relacionadas con:

* Equipamiento.
* Instructores.
* Entrenamiento progresivo.
* Protocolos de seguridad.
* Motos preparadas.
* Experiencia guiada.

No inventar certificaciones.

### Testimonios

Crear un carrusel con testimonios simulados claramente editables.

Cada testimonio debe incluir:

* Nombre.
* Inicial o avatar.
* Tipo de clase.
* Calificación visual.
* Comentario.

### Galería de experiencias

Crear un mosaico dinámico de fotografías basado visualmente en el contenido del Instagram proporcionado.

Agregar un botón:

“Ver más experiencias en Instagram”.

Este botón debe abrir:

https://www.instagram.com/motoschool.pe/

### CTA final

Título:

“Tu próxima aventura comienza sobre dos ruedas.”

Botón:

“Reservar mi clase”.

## Página de clases

Crear una página de catálogo de clases.

Debe incluir:

* Hero interno.
* Buscador.
* Filtros por nivel.
* Filtros por tipo de clase.
* Filtro por duración.
* Filtro por modalidad.
* Ordenamiento.
* Grid responsive.
* Estado vacío.
* Skeleton loaders simulados.

Cada clase debe tener:

* Imagen.
* Título.
* Resumen.
* Nivel.
* Duración.
* Cupos.
* Precio demo.
* Botón “Ver detalles”.
* Botón “Reservar”.

## Detalle de clase

Crear una página completa con:

* Galería.
* Nombre.
* Descripción.
* Nivel recomendado.
* Duración.
* Qué incluye.
* Qué debe llevar el alumno.
* Recomendaciones.
* Información de seguridad.
* Horarios disponibles.
* Instructor demo.
* Preguntas frecuentes.
* Clases relacionadas.
* CTA fijo para reservar.

Agregar un selector visual de:

* Fecha.
* Horario.
* Cantidad de participantes.

## Flujo de reserva

Crear una experiencia de reserva en varios pasos.

### Paso 1: Elegir experiencia

Mostrar las clases disponibles.

### Paso 2: Fecha y horario

Crear un calendario visual mensual.

Permitir seleccionar:

* Día.
* Horario.
* Cantidad de personas.

Mostrar horarios simulados como:

* 8:00 a. m.
* 10:00 a. m.
* 12:00 p. m.
* 3:00 p. m.
* 5:00 p. m.

### Paso 3: Datos del participante

Campos:

* Nombres.
* Apellidos.
* Correo.
* Celular.
* Documento.
* Edad.
* Nivel de experiencia.
* ¿Cuenta con motocicleta propia?
* Contacto de emergencia.
* Observaciones.

Agregar checkboxes de aceptación visual para:

* Términos.
* Política de seguridad.
* Declaración de responsabilidad.

### Paso 4: Resumen

Mostrar:

* Clase seleccionada.
* Fecha.
* Horario.
* Participantes.
* Precio demo.
* Adelanto demo.
* Saldo pendiente demo.

### Paso 5: Confirmación simulada

Mostrar una pantalla premium con:

* Ícono de confirmación.
* Código de reserva.
* Resumen.
* Botón “Ver mi reserva”.
* Botón “Volver al inicio”.

No conectar pasarela de pago real.

Crear una sección visual donde posteriormente pueda integrarse Culqi, Mercado Pago u otra pasarela.

## Página de motocicletas

Crear un catálogo combinado de motocicletas para venta y renta.

Agregar tabs:

* Todas.
* En venta.
* En renta.

Filtros:

* Marca.
* Modelo.
* Cilindrada.
* Tipo.
* Año.
* Precio.
* Disponibilidad.

Cada tarjeta debe mostrar:

* Fotografía.
* Nombre.
* Marca.
* Año.
* Cilindrada.
* Categoría.
* Precio de venta o renta demo.
* Estado.
* Badge.
* Botón “Ver moto”.
* Botón “Consultar”.

## Detalle de motocicleta

Incluir:

* Galería de imágenes.
* Nombre del modelo.
* Precio demo.
* Etiqueta venta o renta.
* Descripción.
* Ficha técnica.
* Cilindrada.
* Año.
* Peso.
* Altura.
* Tipo de motor.
* Transmisión.
* Disponibilidad.
* Características destacadas.
* Requisitos para renta.
* Motocicletas similares.
* Botón “Solicitar información”.
* Botón “Reservar esta moto”.
* Botón de WhatsApp visual.

## Página de renta

Crear una experiencia similar a una plataforma de reservas.

Formulario inicial:

* Fecha de inicio.
* Fecha de devolución.
* Tipo de motocicleta.
* Nivel del conductor.
* Cantidad de motos.

Mostrar motos disponibles con:

* Precio diario demo.
* Depósito demo.
* Disponibilidad.
* Equipamiento incluido.
* Requisitos.
* Botón “Seleccionar”.

Agregar extras simulados:

* Casco.
* Guantes.
* Protección.
* Botas.
* Instructor.
* Transporte de moto.

## Página de experiencias

Crear un catálogo visual para:

* Clases grupales.
* Rutas.
* Eventos.
* Experiencias privadas.
* Actividades empresariales.
* Entrenamientos especiales.

Cada experiencia debe incluir:

* Fotografía.
* Nombre.
* Fecha demo.
* Lugar demo.
* Cupos demo.
* Nivel.
* Botón “Ver experiencia”.

## Página Nosotros

Crear una página emocional y visual.

Incluir:

* Historia de MotoSchool, utilizando únicamente información visible en Instagram.
* Filosofía de la marca.
* Pasión por las motos.
* Cultura off-road.
* Seguridad.
* Comunidad.
* Galería.
* Equipo o instructores solamente si aparecen en el perfil.
* CTA para reservar.

Cuando no exista información suficiente, utilizar textos editables de demostración sin inventar nombres, reconocimientos o estadísticas.

## Contacto

Crear un formulario con:

* Nombre.
* Correo.
* Celular.
* Motivo.
* Mensaje.

Agregar tarjetas para:

* Clases.
* Venta.
* Renta.
* Eventos.

Agregar botón de Instagram dirigido al perfil proporcionado.

Crear una sección para mapa, pero usar un placeholder visual hasta contar con la ubicación real.

## Login y registro

Crear pantallas modernas con:

* Correo.
* Contraseña.
* Mostrar u ocultar contraseña.
* Recordarme.
* Recuperar contraseña.
* Crear cuenta.

El acceso debe ser simulado.

Agregar dos usuarios demo:

Cliente:

* correo: [cliente@motoschool.demo](mailto:cliente@motoschool.demo)
* contraseña: demo123

Administrador:

* correo: [admin@motoschool.demo](mailto:admin@motoschool.demo)
* contraseña: admin123

Al iniciar sesión, redirigir visualmente según el rol.

## Panel del cliente

Crear un dashboard premium con sidebar.

Secciones:

* Resumen.
* Próximas clases.
* Historial.
* Mis reservas.
* Motos rentadas.
* Favoritos.
* Perfil.
* Seguridad.

Mostrar:

* Próxima clase.
* Código de reserva.
* Fecha.
* Estado.
* Pago demo.
* Botón reprogramar.
* Botón cancelar.
* Botón contactar.

Agregar una línea de progreso del alumno:

* Principiante.
* En progreso.
* Intermedio.
* Avanzado.

Todo debe funcionar con datos simulados.

## Panel administrativo

Crear un dashboard profesional y responsive.

### Resumen

Mostrar tarjetas con:

* Reservas del día.
* Próximas clases.
* Ingresos demo.
* Alumnos activos.
* Motos disponibles.
* Motos rentadas.
* Solicitudes pendientes.

Agregar gráficos simulados de:

* Reservas por mes.
* Clases más solicitadas.
* Ocupación semanal.
* Venta versus renta.

### Reservas

Crear una tabla o tarjetas responsive con:

* Código.
* Cliente.
* Clase.
* Fecha.
* Horario.
* Participantes.
* Estado.
* Pago.
* Acciones.

Estados:

* Pendiente.
* Confirmada.
* Reprogramada.
* Completada.
* Cancelada.

Permitir visualmente:

* Cambiar estado.
* Ver detalles.
* Reprogramar.
* Cancelar.
* Contactar al cliente.

### Calendario administrativo

Crear una vista:

* Mensual.
* Semanal.
* Diaria.

Mostrar reservas por horario.

Permitir abrir un modal al seleccionar una reserva.

### Gestión de clases

Crear tarjetas y tabla para:

* Crear.
* Editar.
* Activar.
* Desactivar.
* Eliminar.

Formulario de clase:

* Nombre.
* Descripción.
* Nivel.
* Duración.
* Precio demo.
* Cupos.
* Imagen.
* Equipamiento incluido.
* Horarios.

### Gestión de motos

Permitir visualmente:

* Crear moto.
* Editar moto.
* Marcar como vendida.
* Marcar como rentada.
* Cambiar disponibilidad.
* Eliminar moto.

Campos:

* Marca.
* Modelo.
* Año.
* Cilindrada.
* Tipo.
* Descripción.
* Precio.
* Modalidad.
* Estado.
* Imágenes.

### Clientes

Crear listado con:

* Nombre.
* Correo.
* Celular.
* Cantidad de clases.
* Nivel.
* Última reserva.
* Estado.

## Componentes importantes

Crear componentes reutilizables para:

* Navbar.
* Footer.
* Hero.
* Tarjetas de clases.
* Tarjetas de motos.
* Tarjetas de experiencias.
* Calendario.
* Selector de horario.
* Stepper de reserva.
* Modal.
* Sidebar.
* Tabla administrativa.
* Badge de estados.
* Galería.
* Carrusel.
* Preguntas frecuentes.
* Testimonios.
* Skeleton loaders.
* Empty states.
* Toasts.
* Confirmaciones.

## Datos mock

Crear archivos separados para:

* Clases.
* Motocicletas.
* Reservas.
* Clientes.
* Experiencias.
* Testimonios.
* Horarios.
* Estadísticas.

Utilizar imágenes coherentes con motociclismo, enduro, motocross y off-road.

No mostrar imágenes de motos urbanas genéricas cuando la sección corresponda a entrenamiento off-road.

## UX y responsive

La plataforma debe verse correctamente en:

* Desktop.
* Laptop.
* Tablet.
* Celular.

En mobile:

* Las tarjetas deben apilarse correctamente.
* Los filtros deben abrirse en un drawer.
* El panel administrativo debe usar sidebar colapsable.
* Las tablas deben convertirse en tarjetas.
* Los botones principales deben ser fáciles de tocar.
* La reserva debe mantener un CTA visible.

## Detalles de interacción

Implementar visualmente:

* Favoritos.
* Cambio de tabs.
* Filtros.
* Búsqueda.
* Login simulado.
* Registro simulado.
* Reserva paso a paso.
* Confirmación de reserva.
* Cambio de estado en admin.
* Creación y edición mediante modales.
* Alertas tipo toast.
* Validación de formularios.
* Estados de carga simulados.
* Menú mobile.
* Carruseles.
* Preguntas frecuentes desplegables.

## Importante

* Desarrollar únicamente frontend.
* No usar Supabase.
* No crear base de datos.
* No implementar pagos reales.
* No implementar autenticación real.
* No consumir APIs privadas.
* No inventar información empresarial.
* Utilizar solamente el Instagram proporcionado como referencia de marca.
* Todo dato no encontrado debe aparecer como contenido demo editable.
* Mantener el proyecto preparado para integrar posteriormente Supabase y una pasarela de pago.
* Separar claramente UI, datos mock, tipos y lógica visual.
* Entregar un diseño listo para presentar comercialmente al dueño del negocio.

adicional a ello quiero: Agrega un overlay oscuro encima de la imagen hero 

con un degradado negro (rgba(0,0,0,0.5) a rgba(0,0,0,0.7)) 

para mejorar la legibilidad del texto

y el navbar que resalte tal vez con un color de background de la gama de colores y no un transparente que se vea la imagen hero

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7bffc426-b992-4bcb-9565-1ee79884009e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
