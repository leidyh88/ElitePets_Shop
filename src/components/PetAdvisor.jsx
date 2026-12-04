import { useState, useEffect } from "react";

import {
    getBreeds,
    getBreedById
} from "../services/dogApi";

function PetAdvisor() {

    const [breeds, setBreeds] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [pet, setPet] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Consultar razas al iniciar
    useEffect(() => {

        getBreeds()
            .then(setBreeds)
            .catch(() => {
                setError("No se pudieron cargar las razas.");
            });

    }, []);

    // Consultar información de la raza
    const searchPet = async () => {

        if (!selectedId) return;

        setLoading(true);
        setError("");
        setPet(null);

        try {

            const result = await getBreedById(selectedId);

            setPet(result.attributes);

        } catch (error) {

            setError("No se pudo consultar la mascota.");

        } finally {

            setLoading(false);
        }
    };

    // Mostrar rangos de peso, vida o estatura
    const formatRange = (range, unit) => {

        if (range?.min == null || range?.max == null) {
            return "No disponible";
        }

        return `${range.min} - ${range.max} ${unit}`;
    };

    return (

        <section className="pet-advisor">

            <h2>Conoce a tu mascota</h2>

            <p>
                Descubre las características y necesidades
                de tu mejor amigo con Elite Pets.
            </p>

            <div className="pet-search">

                <select
                    value={selectedId}
                    disabled={loading}
                    onChange={(e) => {
                        setSelectedId(e.target.value);
                        setPet(null);
                        setError("");
                    }}
                >

                    <option value="">
                        Selecciona una raza
                    </option>

                    {breeds.map((breed) => (

                        <option
                            key={breed.id}
                            value={breed.id}
                        >
                            {breed.attributes.name}
                        </option>

                    ))}

                </select>

                <button
                    onClick={searchPet}
                    disabled={!selectedId || loading}
                >
                    {loading
                        ? "Consultando..."
                        : "Conocer mascota"}
                </button>

            </div>

            {error && <p role="alert">{error}</p>}

            {pet && (

                <div className="pet-result">

                    {pet.images?.[0]?.url && (

                        <figure>

                            <img
                                className="pet-photo"
                                src={
                                    pet.images[0].medium
                                    || pet.images[0].url
                                }
                                alt={pet.name}
                            />

                            <figcaption>
                                Foto:{" "}
                                <a
                                    href={pet.images[0].attribution?.source_url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {pet.images[0].attribution?.author}
                                </a>
                                {" · "}
                                <a href={pet.images[0].attribution?.license_url}>
                                    {pet.images[0].attribution?.license}
                                </a>
                            </figcaption>

                        </figure>

                    )}

                    <h3>{pet.name}</h3>

                    <p>{pet.description}</p>

                    <div className="pet-details">

                        <article>
                            <h4>Esperanza de vida</h4>
                            <span>
                                {formatRange(pet.life, "años")}
                            </span>
                        </article>

                        <article>
                            <h4>Peso macho</h4>
                            <span>
                                {formatRange(pet.male_weight, "kg")}
                            </span>
                        </article>

                        <article>
                            <h4>Peso hembra</h4>
                            <span>
                                {formatRange(pet.female_weight, "kg")}
                            </span>
                        </article>

                        <article>
                            <h4>Estatura macho</h4>
                            <span>
                                {formatRange(pet.male_height, "cm")}
                            </span>
                        </article>

                        <article>
                            <h4>Estatura hembra</h4>
                            <span>
                                {formatRange(pet.female_height, "cm")}
                            </span>
                        </article>

                        <article>
                            <h4>Origen</h4>
                            <span>
                                {pet.origin?.country || "No disponible"}
                            </span>
                        </article>

                        <article>
                            <h4>Nivel de energía</h4>
                            <span>
                                {pet.traits?.energy != null
                                    ? `${pet.traits.energy}/5`
                                    : "No disponible"}
                            </span>
                        </article>

                        <article>
                            <h4>Ejercicio diario</h4>
                            <span>
                                {pet.traits?.exercise_minutes != null
                                    ? `${pet.traits.exercise_minutes} minutos`
                                    : "No disponible"}
                            </span>
                        </article>

                        <article>
                            <h4>Compatibilidad con niños</h4>
                            <span>
                                {pet.traits?.good_with_children != null
                                    ? `${pet.traits.good_with_children}/5`
                                    : "No disponible"}
                            </span>
                        </article>

                    </div>

                    <h3>Temperamento</h3>

                    <div className="pet-traits">

                        {pet.traits?.temperament?.length
                            ? pet.traits.temperament.map(
                                (trait, index) => (
                                    <span key={index}>{trait}</span>
                                )
                            )
                            : "No disponible"
                        }

                    </div>

                </div>

            )}

        </section>

    );
}

export default PetAdvisor;