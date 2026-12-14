-- ClubFin: finanzas transparentes y gestión de un club de vóleibol.
INSERT INTO projects (
    title,
    slug,
    short_description,
    description,
    image_url,
    github_url,
    demo_url,
    featured
)
VALUES (
    'ClubFin',
    'clubfin',
    'Finanzas transparentes, cuotas y vida de club para un club de vóleibol, desde el celular.',
    'ClubFin nació para el club de vóleibol Punto Impacto: la directiva registra cada ingreso y egreso con su boleta, y las familias ven el saldo, los movimientos y los comprobantes desde el celular. Nada se borra ni se edita: los errores se corrigen con un asiento inverso, los egresos grandes necesitan la aprobación de otro dirigente y cada mes se cierra con una rendición en PDF. Además, cada profe lleva las cuotas y planillas de sus categorías, los apoderados informan sus pagos con la foto de la transferencia, y el club publica noticias, avisos y un calendario con entrenamientos semanales. Es una PWA en React y TypeScript sobre Supabase, con las reglas de negocio y los permisos por rol en PostgreSQL (RLS, triggers y pruebas SQL en CI), y funciona con costo cero en Cloudflare Workers.',
    NULL,
    NULL,
    'https://clubfin.joseastorgavaras.workers.dev',
    TRUE
)
ON CONFLICT (slug) DO NOTHING;
