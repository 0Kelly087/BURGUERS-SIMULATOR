# 🌊 Burgers Simulator

Simulador numérico interactivo de la **Ecuación de Burgers** con diseño tecnológico neon.

## ∂u/∂t + u·∂u/∂x = ν·∂²u/∂x²

---

## Estructura del Proyecto

```
burgers-simulator/
├── index.html              ← Ventana 1: Inicio
├── style/
│   ├── main.css            ← Estilos globales + variables neon
│   ├── nav.css             ← Navbar compartida
│   └── ventana[1-9].css   ← CSS por ventana
├── pages/
│   ├── menu.html           ← Ventana 2: Menú Principal
│   ├── tutorial.html       ← Ventana 3: Tutorial (6 secciones)
│   ├── simulacion.html     ← Ventana 4: Entrada de Datos
│   ├── sim-corriendo.html  ← Ventana 5: Tiempo Corriendo
│   ├── sim-distancia.html  ← Ventana 6: Distancia Ingresada
│   ├── grafica.html        ← Ventana 7: Gráfica (Chart.js)
│   ├── documentacion.html  ← Ventana 8: Documentación
│   └── arduino.html        ← Ventana 9: Arduino/Serial
├── js/
│   ├── main.js             ← Efectos neon globales
│   ├── nav.js              ← Navbar dinámica
│   ├── simulacion.js       ← Cronómetro + física Burgers (Lax-Wendroff)
│   ├── grafica.js          ← Chart.js helper
│   └── arduino.js          ← Web Serial API
└── assets/
    └── logo.svg
```

## Cómo usar

1. Abre `index.html` en **VS Code** con Live Server
2. O usa cualquier servidor HTTP local:
   ```bash
   python -m http.server 8080
   # Abre http://localhost:8080
   ```

## Características

- 🎨 Diseño neon oscuro con paleta **navy + orange + cyan**
- 🧮 Solucionador numérico **Lax-Wendroff** en JavaScript puro
- 📈 Gráficas interactivas con **Chart.js**
- ⏱️ Cronómetro funcional con física en tiempo real
- 📡 Soporte **Web Serial API** para sensores Arduino
- 🌊 Animaciones de partículas y efectos de escaneo

## Tecnologías

- HTML5 + CSS3 (variables, animations, grid, backdrop-filter)
- JavaScript ES6+ (módulos, async/await)
- Chart.js 4.4
- Google Fonts: Orbitron + Exo 2 + Share Tech Mono
- Web Serial API (Chrome/Edge 89+)

## Compatibilidad

| Browser | Soporte |
|---------|---------|
| Chrome 89+ | ✅ Completo (incl. Arduino) |
| Edge 89+   | ✅ Completo (incl. Arduino) |
| Firefox    | ⚠️ Sin Serial API |
| Safari     | ⚠️ Sin Serial API |

---

*Física · Matemáticas · Computación*
