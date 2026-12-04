const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function isSupabaseConfigured() {
    return Boolean(supabaseUrl && supabaseAnonKey);
}

/** Guarda un propietario y todas sus mascotas mediante una única función SQL. */
export async function saveOwnerRegistration(registration) {
    if (!isSupabaseConfigured()) {
        throw new Error(
            "Falta configurar Supabase. Copia .env.example a .env.local y agrega la URL y la clave anon de tu proyecto."
        );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/register_owner_with_pets`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
            owner_data: registration.owner,
            pets_data: registration.pets,
        }),
    });

    if (!response.ok) {
        let message = "No fue posible guardar el registro en la base de datos.";
        try {
            const error = await response.json();
            if (error.message) message = error.message;
            if (error.code === "23505") {
                message = "Ya existe un propietario con ese documento. Verifica la información ingresada.";
            }
        } catch {
            // Conserva el mensaje general si la respuesta no contiene JSON.
        }
        throw new Error(message);
    }

    return response.json();
}
