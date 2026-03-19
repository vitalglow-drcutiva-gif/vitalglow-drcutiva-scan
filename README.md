# VitalGlow DrCutiva Scan

MVP web autocontenido de una calculadora metabólica para:

- IMC
- Clasificación IMC
- Riesgo abdominal por sexo
- Índice VitalGlow de 0 a 100

## Ejecutar localmente

Como el proyecto no depende de frameworks ni paquetes, puedes abrir `index.html` directamente en tu navegador.

Opciones:

1. Haz doble clic en `index.html`.
2. O ejecuta `start-local.bat` en Windows.
3. O ábrelo desde un servidor estático local si luego quieres integrarlo en otro stack.

## Archivos

- `index.html`: estructura de la aplicación
- `styles.css`: diseño premium oscuro con acentos verdes y dorados
- `app.js`: lógica de cálculo e interpretación clínica simple

## Despliegue en Vercel

1. Sube este proyecto a un repositorio Git.
2. En Vercel, crea un nuevo proyecto e importa ese repositorio.
3. Mantén la configuración como sitio estático, sin framework preset especial.
4. Publica usando `index.html` como punto de entrada en la raíz del proyecto.
