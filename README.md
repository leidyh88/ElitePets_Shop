# Elite Pets Shop

Tienda de mascotas académica construida con React y Vite. Incluye catálogo local, filtros, búsqueda, carrito, confirmación simulada y registro de propietarios con una o varias mascotas.

## Requisitos

- Node.js 20.19+ o 22.12+.
- npm.
- Un proyecto gratuito de Supabase para guardar propietarios y mascotas en PostgreSQL.

## 1. Crear y configurar la base de datos

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. En el panel del proyecto, abre **SQL Editor**.
3. Abre el archivo `supabase/schema.sql` de este proyecto, copia todo su contenido y ejecútalo en el SQL Editor.
4. En Supabase, entra a **Project Settings > API** (o **Data API**, según la versión del panel) y copia la **Project URL** y la clave pública **anon / publishable**.
5. En la raíz de este proyecto, crea un archivo llamado `.env.local` a partir de `.env.example`.
6. Pega los valores reales:

```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_CLAVE_PUBLICA_ANON
```

No uses la clave `service_role` ni una clave secreta en el navegador. La clave pública está diseñada para usarse desde el frontend; la seguridad de las tablas se aplica mediante RLS y la función SQL.

## 2. Instalar y ejecutar

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Vite. Si cambias `.env.local` mientras el servidor está activo, reinicia `npm run dev`.

## 3. Cómo funciona el registro

- El formulario de `src/components/PetRegistration.jsx` recoge los datos del propietario y las mascotas.
- `src/services/supabase.js` envía el registro a Supabase mediante la función RPC `register_owner_with_pets`.
- `supabase/schema.sql` crea las tablas `owners` y `pets` y la función que inserta ambos registros en una sola transacción.
- El documento identifica al propietario. Si vuelve a registrar mascotas con el mismo documento, se actualizan sus datos y se agregan las nuevas mascotas al mismo propietario.
- Las tablas tienen Row Level Security activado y no conceden lectura directa a visitantes anónimos. El formulario solo recibe el identificador del propietario guardado.

## 4. Verificar los registros

En Supabase abre **Table Editor** y consulta las tablas `owners` y `pets`. Cada fila de `pets` contiene `owner_id`, que la relaciona con su propietario.

## Seguridad y alcance

Este proyecto permite enviar registros desde una página pública. La política actual permite ejecutar únicamente la función de registro y no permite consultar los datos personales desde el navegador. Para una tienda en producción se recomienda agregar autenticación de propietarios o un panel administrativo protegido, controles anti-spam/rate limiting, verificación de correo y una política de privacidad. No publiques claves secretas en archivos `VITE_*`.

El catálogo, carrito y checkout siguen siendo demostrativos: esta integración conecta únicamente el registro de propietarios y mascotas; no implementa pagos, inventario ni órdenes reales.
