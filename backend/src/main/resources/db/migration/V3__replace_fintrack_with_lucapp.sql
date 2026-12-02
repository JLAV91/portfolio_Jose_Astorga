-- Lucapp reemplaza a FinTrack como proyecto destacado del portafolio.
UPDATE projects
SET
    title = 'Lucapp',
    slug = 'lucapp',
    short_description = 'Tu presupuesto mensual y tus compras en cuotas, en la web y en Android.',
    description = 'Lucapp organiza el presupuesto mensual y las compras en cuotas. Anotas tu sueldo, tus cuentas fijas y tus compras en cuotas una sola vez, y la app las reparte en cada mes y te dice cuánto te queda. La web está hecha con React y la app Android con React Native y Expo, sobre una API en NestJS con Prisma y PostgreSQL. Incluye inicio de sesión con Google o email y se despliega con Docker en Google Cloud Run.',
    demo_url = 'https://lucapp.cl',
    featured = TRUE,
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'fintrack';
