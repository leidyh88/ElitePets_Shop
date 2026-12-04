import { useState } from "react";

function createPet() {
    return {
        id: crypto.randomUUID(),
        name: "",
        species: "",
        breed: "",
        sex: "",
        birthDate: "",
        weight: "",
        observations: ""
    };
}

const emptyOwner = {
    name: "",
    document: "",
    email: "",
    phone: "",
    city: "",
    address: ""
};

function PetRegistration({ onClose, onSave }) {
    const [owner, setOwner] = useState(emptyOwner);
    const [pets, setPets] = useState([createPet()]);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    function handleOwnerChange(event) {
        const { name, value } = event.target;
        setOwner(current => ({ ...current, [name]: value }));
    }

    function handlePetChange(id, event) {
        const { name, value } = event.target;
        setPets(current => current.map(pet =>
            pet.id === id ? { ...pet, [name]: value } : pet
        ));
    }

    function addPet() {
        setPets(current => [...current, createPet()]);
    }

    function removePet(id) {
        setPets(current => current.length > 1
            ? current.filter(pet => pet.id !== id)
            : current
        );
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        const cleanedPets = pets.map(({ id, ...pet }) => ({
            ...pet,
            weight: pet.weight === "" ? "" : Number(pet.weight)
        }));

        const registration = {
            owner: { ...owner },
            pets: cleanedPets,
        };

        setIsSaving(true);
        try {
            await onSave(registration);
        } catch (saveError) {
            setError(saveError.message || "No fue posible guardar el registro. Inténtalo nuevamente.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div className="registration-overlay" onMouseDown={event => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <section className="registration-modal" role="dialog" aria-modal="true" aria-labelledby="registration-heading">
                <header className="registration-header">
                    <div>
                        <span>ELITE PETS · REGISTRO</span>
                        <h2 id="registration-heading">Registra a tu familia peluda</h2>
                        <p>Completa tus datos y agrega todas las mascotas que quieras registrar.</p>
                    </div>
                    <button className="registration-close" type="button" onClick={onClose} aria-label="Cerrar formulario">×</button>
                </header>

                <form onSubmit={handleSubmit}>
                    <div className="registration-section-heading">
                        <span className="registration-step">01</span>
                        <div>
                            <h3>Información del propietario</h3>
                            <p>Datos de contacto del responsable de las mascotas.</p>
                        </div>
                    </div>

                    <div className="registration-grid">
                        <label>Nombre completo *
                            <input name="name" autoComplete="name" placeholder="Nombre y apellidos" value={owner.name} onChange={handleOwnerChange} required />
                        </label>
                        <label>Documento de identidad *
                            <input name="document" placeholder="Número de documento" value={owner.document} onChange={handleOwnerChange} required />
                        </label>
                        <label>Correo electrónico *
                            <input type="email" name="email" autoComplete="email" placeholder="correo@ejemplo.com" value={owner.email} onChange={handleOwnerChange} required />
                        </label>
                        <label>Teléfono *
                            <input type="tel" name="phone" autoComplete="tel" placeholder="Número de contacto" value={owner.phone} onChange={handleOwnerChange} required />
                        </label>
                        <label>Ciudad *
                            <input name="city" autoComplete="address-level2" placeholder="Ciudad de residencia" value={owner.city} onChange={handleOwnerChange} required />
                        </label>
                        <label>Dirección *
                            <input name="address" autoComplete="street-address" placeholder="Dirección de residencia" value={owner.address} onChange={handleOwnerChange} required />
                        </label>
                    </div>

                    <div className="registration-separator" />

                    <div className="registration-section-heading registration-pets-heading">
                        <span className="registration-step">02</span>
                        <div>
                            <h3>Información de las mascotas</h3>
                            <p>Agrega una o más mascotas asociadas a este propietario.</p>
                        </div>
                        <button className="registration-add-button" type="button" onClick={addPet} disabled={isSaving || pets.length >= 20}>＋ Agregar mascota</button>
                    </div>

                    {pets.map((pet, index) => (
                        <article className="pet-registration-card" key={pet.id}>
                            <div className="pet-card-heading">
                                <div className="pet-card-title"><span>🐾</span><h4>Mascota {index + 1}</h4></div>
                                {pets.length > 1 && <button className="registration-remove-button" type="button" disabled={isSaving} onClick={() => removePet(pet.id)}>Eliminar</button>}
                            </div>
                            <div className="registration-grid">
                                <label>Nombre de la mascota *
                                    <input name="name" placeholder="¿Cómo se llama?" value={pet.name} onChange={event => handlePetChange(pet.id, event)} required />
                                </label>
                                <label>Especie *
                                    <select name="species" value={pet.species} onChange={event => handlePetChange(pet.id, event)} required>
                                        <option value="">Selecciona una especie</option>
                                        <option value="Perro">Perro</option>
                                        <option value="Gato">Gato</option>
                                        <option value="Otra">Otra</option>
                                    </select>
                                </label>
                                <label>Raza
                                    <input name="breed" placeholder="Raza (opcional)" value={pet.breed} onChange={event => handlePetChange(pet.id, event)} />
                                </label>
                                <label>Sexo *
                                    <select name="sex" value={pet.sex} onChange={event => handlePetChange(pet.id, event)} required>
                                        <option value="">Selecciona una opción</option>
                                        <option value="Macho">Macho</option>
                                        <option value="Hembra">Hembra</option>
                                    </select>
                                </label>
                                <label>Fecha de nacimiento
                                    <input type="date" name="birthDate" max={new Date().toISOString().slice(0, 10)} value={pet.birthDate} onChange={event => handlePetChange(pet.id, event)} />
                                </label>
                                <label>Peso aproximado (kg)
                                    <input type="number" name="weight" min="0" step="0.1" placeholder="Ej. 8.5" value={pet.weight} onChange={event => handlePetChange(pet.id, event)} />
                                </label>
                                <label className="registration-full-width">Observaciones
                                    <textarea name="observations" rows="3" placeholder="Características o información adicional (opcional)" value={pet.observations} onChange={event => handlePetChange(pet.id, event)} />
                                </label>
                            </div>
                        </article>
                    ))}

                    {error && <p className="registration-error" role="alert">{error}</p>}
                    <p className="registration-required-note">* Campos obligatorios</p>
                    <div className="registration-actions">
                        <button className="registration-cancel" type="button" onClick={onClose} disabled={isSaving}>Cancelar</button>
                        <button className="registration-submit" type="submit" disabled={isSaving}>{isSaving ? "Guardando..." : "Guardar registro"} <span>→</span></button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default PetRegistration;
