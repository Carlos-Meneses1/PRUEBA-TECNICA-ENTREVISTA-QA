# Automatización de Pruebas — Sauce Demo

Pruebas E2E con Cypress sobre https://sauce-demo.myshopify.com

---

## Estructura

```
AUTOMATIZACION/
├── cypress/
│   ├── e2e/
│   │   └── test.cy.js        # Casos de prueba
│   ├── fixtures/
│   │   └── example.json      # Datos de prueba
│   └── support/
│       ├── commands.js       # Comandos personalizados
│       └── e2e.js
├── cypress.config.js         # Configuración
└── package.json
```

---

## Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Correr las pruebas
npx cypress run
```

---

## Pruebas incluidas

- Verifica que los productos se ordenan de menor a mayor precio
- Verifica que el primer producto es el más barato
