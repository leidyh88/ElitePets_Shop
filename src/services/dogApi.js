const API_URL = "https://dogapi.dog/api/v2";

// Consultar todas las razas
export async function getBreeds() {
    const breeds = [];
    let url = `${API_URL}/breeds?page[size]=100`;

    while (url) {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Error al consultar las razas");
        }

        const result = await response.json();

        breeds.push(...result.data);

        url = result.links?.next || null;
    }

    return breeds;
}

// Consultar una raza específica
export async function getBreedById(id) {

    const response = await fetch(
        `${API_URL}/breeds/${id}`
    );

    if (!response.ok) {
        throw new Error("Error al consultar la mascota");
    }

    const result = await response.json();

    return result.data;
}