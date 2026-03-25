# TrackRun — App de Seguimiento de Actividad Física

> PWA (Progressive Web App) multiplataforma para Android e iOS con seguimiento GPS en tiempo real, comparativas automáticas y notificaciones por voz.

---

## 📱 Características Implementadas

### Core
- ✅ Iniciar / Pausar / Reanudar / Finalizar sesión
- ✅ Timer en tiempo real (HH:MM:SS)
- ✅ Distancia recorrida en km (actualización cada segundo)
- ✅ Ritmo promedio (min/km)
- ✅ Velocidad actual (km/h)

### GPS y Mapa
- ✅ Integración con GPS nativo del dispositivo
- ✅ Modo simulación automático si no hay GPS disponible
- ✅ Mapa en canvas con ruta trazada en tiempo real
- ✅ Punto de inicio (azul) y posición actual (verde)
- ✅ Cálculo de distancia con fórmula Haversine (preciso)

### Almacenamiento
- ✅ `localStorage` para historial persistente entre sesiones
- ✅ Guarda: fecha, tiempo total, distancia, tipo de actividad, ruta
- ✅ Sin necesidad de backend ni conexión a internet

### Comparación Automática
- ✅ Al terminar una sesión, compara con la anterior del mismo tipo
- ✅ Muestra diferencia de distancia y tiempo con colores (verde/rojo)
- ✅ Mensaje descriptivo: "Hoy corriste 0.8 km más que la última vez"

### Notificaciones por Voz (TTS)
- ✅ Cada km completado activa Text-to-Speech en español
- ✅ Anuncia: distancia alcanzada + tiempo transcurrido
- ✅ Toast visual con la información del km
- ✅ Usa `SpeechSynthesisUtterance` nativo del sistema (sin APIs externas)

### Funcionamiento en Segundo Plano
- ✅ Service Worker registrado para operación offline
- ✅ Web App Manifest para instalación como app nativa
- ✅ Wake Lock API para mantener pantalla encendida durante sesión
- ✅ Notificaciones push via Service Worker al completar km

### Interfaz
- ✅ Diseño dark mode por defecto
- ✅ Pantalla principal: botón grande + datos en tiempo real
- ✅ Historial con lista de actividades y gráfico semanal
- ✅ Modal de detalle con comparativa por actividad
- ✅ Objetivos diarios configurables (km y tiempo)
- ✅ Estadísticas totales acumuladas

### Actividades Soportadas
- 🏃 Correr
- 🚶 Caminar
- 🚴 Ciclismo

---

## 🚀 Instalación y Uso

### Opción 1: Abrir directamente en navegador

1. Descarga los archivos o clona el repositorio
2. Abre `index.html` en un navegador moderno (Chrome, Safari, Firefox)
3. La app funcionará inmediatamente

### Opción 2: Instalar como PWA en Android

1. Abre Chrome en tu Android
2. Navega a la URL donde está alojada la app (o abre el archivo)
3. Chrome mostrará automáticamente "Añadir a pantalla de inicio"
4. Toca el banner o ve a Menú → "Añadir a pantalla de inicio"
5. La app se instala como una app nativa con icono propio

### Opción 3: Instalar como PWA en iOS

1. Abre Safari en tu iPhone/iPad
2. Navega a la URL de la app
3. Toca el botón de compartir (□↑)
4. Selecciona "Añadir a pantalla de inicio"
5. La app se instala con soporte para funcionamiento sin internet

### Opción 4: Servidor local (desarrollo)

```bash
# Con Python 3
python3 -m http.server 8080

# Con Node.js
npx serve .

# Luego abrir: http://localhost:8080
```

> **Nota**: Para GPS en tiempo real, la app debe servirse desde HTTPS o localhost.

---

## 📋 Permisos Requeridos

| Permiso | Plataforma | Para qué |
|---------|-----------|----------|
| Ubicación en primer plano | Android/iOS | Rastreo GPS activo |
| Ubicación en segundo plano | Android | GPS con pantalla bloqueada |
| Notificaciones | Android/iOS | Alertas de km completados |
| Wake Lock | Android | Mantener pantalla encendida |

---

## 🗂 Estructura de Archivos

```
fitness-tracker/
├── index.html          # App completa (HTML + CSS + JS)
├── manifest.json       # PWA manifest para instalación nativa
├── sw.js               # Service Worker (offline + background)
└── README.md           # Esta documentación
```

---

## 🔧 Tecnologías Usadas

| Tecnología | Uso |
|-----------|-----|
| HTML5/CSS3/JavaScript | App completa (sin frameworks externos) |
| Geolocation API | GPS nativo del dispositivo |
| Canvas API | Mapa de ruta en tiempo real |
| SpeechSynthesis API | Notificaciones por voz en español |
| Service Worker API | Funcionamiento offline y segundo plano |
| Web App Manifest | Instalación como app nativa (PWA) |
| Wake Lock API | Evitar que se apague la pantalla |
| localStorage | Persistencia de datos local |
| Haversine Formula | Cálculo preciso de distancia GPS |

---

## 📱 Compatibilidad

| Plataforma | Soporte |
|-----------|---------|
| Android (Chrome) | ✅ Completo |
| iOS 14.5+ (Safari) | ✅ Completo |
| iOS < 14.5 | ⚠️ Sin TTS en segundo plano |
| Desktop Chrome/Edge | ✅ Completo |
| Firefox | ✅ Mayormente completo |

---

## 📊 Datos Almacenados

Cada sesión guarda en `localStorage`:

```json
{
  "id": 1706184000000,
  "type": "running",
  "date": "2024-01-25T10:00:00.000Z",
  "duration": 1800,
  "distance": 5.23,
  "pace": 344.2,
  "route": [
    { "lat": -32.8908, "lng": -68.8271 },
    ...
  ]
}
```

---

## 🔄 Migración a React Native / Flutter

Esta PWA es la base funcional completa. Para convertirla a app nativa:

### React Native
1. Instala: `npx create-expo-app TrackRun`
2. Reemplaza Geolocation API → `expo-location`
3. Reemplaza Canvas → `react-native-maps`
4. Reemplaza SpeechSynthesis → `expo-speech`
5. Reemplaza localStorage → `@react-native-async-storage/async-storage`
6. Agrega background task → `expo-task-manager` + `expo-background-fetch`

### Flutter
1. GPS: `geolocator` package
2. Mapas: `google_maps_flutter` package
3. TTS: `flutter_tts` package
4. Storage: `sqflite` o `hive`
5. Background: `flutter_background_service`

---

## 🐛 Troubleshooting

**GPS no funciona:**
- Asegúrate de estar en HTTPS o localhost
- Concede permiso de ubicación al navegador
- El modo simulación se activa automáticamente si no hay GPS

**TTS no suena:**
- Algunos navegadores requieren interacción del usuario primero
- Verifica que el volumen del dispositivo esté activo
- iOS Safari puede tener restricciones adicionales

**App no se instala como PWA:**
- Requiere HTTPS (no funciona en HTTP excepto localhost)
- Chrome en Android muestra el banner automáticamente
- Safari en iOS: usar opción "Compartir → Añadir a inicio"

---

## 📝 Licencia

MIT — Libre para uso personal y comercial.
