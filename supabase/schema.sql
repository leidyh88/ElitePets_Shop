-- Elite Pets: esquema inicial para propietarios y mascotas.
-- Ejecuta este archivo completo en Supabase > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.owners (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    document_number text not null unique,
    email text not null,
    phone text not null,
    city text not null,
    address text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.pets (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null references public.owners(id) on delete cascade,
    name text not null,
    species text not null,
    breed text,
    sex text not null,
    birth_date date,
    weight numeric(7,2),
    observations text,
    created_at timestamptz not null default now(),
    constraint pets_species_check check (species in ('Perro', 'Gato', 'Otra')),
    constraint pets_sex_check check (sex in ('Macho', 'Hembra')),
    constraint pets_weight_check check (weight is null or weight >= 0)
);

create index if not exists pets_owner_id_idx on public.pets(owner_id);

-- Las tablas contienen datos personales: no se permite acceso directo desde el navegador.
alter table public.owners enable row level security;
alter table public.pets enable row level security;

revoke all on public.owners from anon, authenticated;
revoke all on public.pets from anon, authenticated;

-- RPC atómica: propietario y mascotas se guardan en una sola transacción.
create or replace function public.register_owner_with_pets(
    owner_data jsonb,
    pets_data jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
    new_owner_id uuid;
    pet_item jsonb;
    normalized_document text;
begin
    if owner_data is null or jsonb_typeof(owner_data) <> 'object' then
        raise exception 'Los datos del propietario no son válidos.' using errcode = '22023';
    end if;

    if pets_data is null or jsonb_typeof(pets_data) <> 'array' then
        raise exception 'La lista de mascotas no es válida.' using errcode = '22023';
    end if;

    if jsonb_array_lengt
    h(pets_data) < 1 or jsonb_array_length(pets_data) > 20 then
        raise exception 'Debes registrar entre 1 y 20 mascotas.' using errcode = '22023';
    end if;

    if coalesce(trim(owner_data->>'name'), '') = ''
       or coalesce(trim(owner_data->>'document'), '') = ''
       or coalesce(trim(owner_data->>'email'), '') = ''
       or coalesce(trim(owner_data->>'phone'), '') = ''
       or coalesce(trim(owner_data->>'city'), '') = ''
       or coalesce(trim(owner_data->>'address'), '') = '' then
        raise exception 'Completa todos los campos obligatorios del propietario.' using errcode = '22023';
    end if;

    for pet_item in select value from jsonb_array_elements(pets_data)
    loop
        if coalesce(trim(pet_item->>'name'), '') = ''
           or coalesce(trim(pet_item->>'species'), '') = ''
           or coalesce(trim(pet_item->>'sex'), '') = '' then
            raise exception 'Completa nombre, especie y sexo de cada mascota.' using errcode = '22023';
        end if;
    end loop;

    normalized_document := trim(owner_data->>'document');

    insert into public.owners (
        full_name, document_number, email, phone, city, address
    ) values (
        trim(owner_data->>'name'), normalized_document,
        lower(trim(owner_data->>'email')), trim(owner_data->>'phone'),
        trim(owner_data->>'city'), trim(owner_data->>'address')
    )
    on conflict (document_number) do update set
        full_name = excluded.full_name,
        email = excluded.email,
        phone = excluded.phone,
        city = excluded.city,
        address = excluded.address,
        updated_at = now()
    returning id into new_owner_id;

    for pet_item in select value from jsonb_array_elements(pets_data)
    loop
        insert into public.pets (
            owner_id, name, species, breed, sex, birth_date, weight, observations
        ) values (
            new_owner_id,
            trim(pet_item->>'name'),
            trim(pet_item->>'species'),
            nullif(trim(coalesce(pet_item->>'breed', '')), ''),
            trim(pet_item->>'sex'),
            nullif(pet_item->>'birthDate', '')::date,
            nullif(pet_item->>'weight', '')::numeric,
            nullif(trim(coalesce(pet_item->>'observations', '')), '')
        );
    end loop;

    return new_owner_id;
end;
$$;

revoke all on function public.register_owner_with_pets(jsonb, jsonb) from public;
grant execute on function public.register_owner_with_pets(jsonb, jsonb) to anon, authenticated;

-- Solicita a la API de Supabase actualizar el esquema expuesto.
notify pgrst, 'reload schema';
