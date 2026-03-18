# Quixotic Dashboard

Dashboard financiero completo construido con Next.js 14, React 18 y Tailwind CSS.

## Características

- ✅ Diseño responsive con Grid y Flexbox
- ✅ Componentes modulares y reutilizables
- ✅ Tarjeta VISA interactiva con gradiente
- ✅ Gráfico de barras con engagement rate
- ✅ Gráfico de área con balance total
- ✅ Tabla de historial de pagos
- ✅ Sidebar con navegación
- ✅ Header con búsqueda y notificaciones
- ✅ Diseño pixel-perfect según mockup

## Tecnologías

- **Next.js 14** - Framework React con App Router
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utility-first
- **CSS Grid & Flexbox** - Layout responsive

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador

## Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
└── components/
    ├── Header.tsx          # Barra superior con navegación
    ├── Sidebar.tsx         # Barra lateral con iconos
    ├── PaymentGoalLeft.tsx # Tarjeta VISA y revenue
    ├── EngagementRate.tsx  # Gráfico de barras
    ├── PaymentGoalRight.tsx # Balance y crédito
    └── PaymentHistory.tsx  # Tabla de transacciones
```

## Componentes

### Header
- Logo Quixotic
- Navegación (Dashboard, Reports, Documents, History, Contacts)
- Búsqueda, notificaciones y perfil

### Sidebar
- 10 iconos de navegación
- Ícono activo en verde
- Settings y logout al final

### PaymentGoalLeft
- Tarjeta VISA con gradiente verde
- Balance: $78,989.09
- Weekly Revenue: +3,945 USD (+12.8%)

### EngagementRate
- Gráfico de barras con patrón diagonal
- Toggle Monthly/Annually
- Datos de 6 meses (JAN-JUN)
- Highlight en abril (+47.8%)

### PaymentGoalRight
- Total Balance: $32,678.90
- Gráfico de área con tendencia
- Botones Send/Receive
- Amount of credit: $8,945.89
- Mandatory Payments con avatares

### PaymentHistory
- Tabla con 3 transacciones
- Logos de Dribbble, Google Pay, Amazon
- Columnas: Name, Date, Time, Status, Amount
- Estado "Successful" en verde

## Colores

- **Verde Principal**: #2D8B6E
- **Verde Claro**: #A8E6CF
- **Fondo**: #F5F5F5
- **Blanco**: #FFFFFF
- **Gris**: #9CA3AF
- **Negro**: #000000

## Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Producción
npm run start    # Servidor producción
npm run lint     # Linter
```

## Notas de Diseño

- Todas las tarjetas tienen `rounded-2xl` y sombras sutiles
- Espaciado consistente de 24px (gap-6)
- Tipografía sans-serif moderna
- Grid de 12 columnas: 3-6-3
- Iconos SVG inline para mejor rendimiento
- Gradientes en tarjeta VISA
- Patrón diagonal en barras del gráfico

## Licencia

MIT
