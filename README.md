# Sistema de Parqueadero

Sistema de gestión de parqueadero desarrollado con Angular 19 y Material Design. Permite el control de ingresos y salidas de vehículos, seguimiento de ocupación y generación de reportes.

## 🚗 Características

- **Dashboard Interactivo**: Panel de control con estadísticas en tiempo real
- **Registro de Vehículos**: Formulario para registrar ingresos con validación
- **Control de Ocupación**: Seguimiento de espacios disponibles por tipo de vehículo
- **Actividad Reciente**: Historial de movimientos de vehículos
- **Interfaz Responsiva**: Diseño adaptativo para diferentes dispositivos
- **Material Design**: Interfaz moderna y intuitiva

## 🛠️ Tecnologías Utilizadas

- **Angular 19**: Framework principal
- **Angular Material**: Componentes de UI
- **TypeScript**: Lenguaje de programación
- **CSS Grid & Flexbox**: Layout responsivo
- **Reactive Forms**: Formularios reactivos con validación

## 📦 Instalación

1. **Clonar el repositorio**:
```bash
git clone <url-del-repositorio>
cd parqueadero
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Ejecutar el servidor de desarrollo**:
```bash
ng serve
```

4. **Abrir en el navegador**:
```
http://localhost:4200
```

## 🚀 Uso

### Dashboard Principal
- Visualiza estadísticas de ocupación
- Revisa actividad reciente de vehículos
- Accede a funciones rápidas

### Registrar Ingreso
1. Haz clic en "Registrar Ingreso" en el dashboard
2. Completa el formulario con:
   - Placa del vehículo (formato: ABC123)
   - Tipo de vehículo (Carro, Moto, Camión)
   - Datos del propietario
   - Teléfono de contacto
   - Observaciones (opcional)
3. Haz clic en "Registrar Ingreso"

## 📱 Funcionalidades

### Estadísticas en Tiempo Real
- Espacios ocupados vs. totales
- Ingresos del día
- Ganancia diaria
- Vehículos que han salido

### Control de Ocupación
- Seguimiento por tipo de vehículo
- Barras de progreso visuales
- Porcentaje de ocupación general

### Actividad Reciente
- Lista de últimos movimientos
- Información de placa y tipo
- Estado de ingreso/salida
- Hora del movimiento

## 🎨 Estructura del Proyecto

```
src/app/
├── components/
│   ├── dashboard/           # Panel principal
│   └── vehicle-entry/       # Formulario de registro
├── app-routing.module.ts    # Configuración de rutas
├── material.module.ts       # Módulos de Material Design
└── app.component.*          # Componente raíz
```

## 🔧 Desarrollo

### Generar un nuevo componente:
```bash
ng generate component components/nombre-componente
```

### Ejecutar pruebas:
```bash
ng test
```

### Construir para producción:
```bash
ng build
```

## 📋 Próximas Funcionalidades

- [ ] Registro de salida de vehículos
- [ ] Cálculo automático de tarifas
- [ ] Generación de reportes PDF
- [ ] Configuración de tarifas
- [ ] Historial completo de movimientos
- [ ] Autenticación de usuarios
- [ ] Base de datos persistente

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ usando Angular 19**
