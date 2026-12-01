function PremiumHero() {

    const benefits = [
        {
            icon: "↗",
            title: "Compra de demostración",
            text: "Proyecto académico"
        },
        {
            icon: "◇",
            title: "Compra sencilla",
            text: "Una experiencia clara y rápida"
        },
        {
            icon: "⚡",
            title: "Productos para mascotas",
            text: "Cuidado con cariño"
        },
        {
            icon: "☆",
            title: "Experiencia premium",
            text: "Diseñada para cualquier dispositivo"
        }
    ];


    return (
        <section
            className="premium-hero"
            id="top"
        >

            <div className="premium-hero-overlay"></div>
            <div className="premium-hero-glow"></div>


            <div className="premium-hero-inner">

                <div className="premium-hero-layout">

                    <div className="premium-hero-copy">

                        <div className="premium-hero-pill">

                            <span></span>

                            Bienestar para tus mejores amigos

                        </div>


                        <h1>
                            Todo para
                            <span>
                                sus huellas felices.
                            </span>
                        </h1>


                        <p>
                            Alimentación, accesorios y cuidados para acompañar a tus perros y gatos en cada etapa de su vida.
                        </p>


                        <div className="premium-hero-actions">

                            <a
                                href="#products"
                                className="premium-primary-action"
                            >
                                Explorar catálogo

                                <span>
                                    →
                                </span>
                            </a>


                            <a
                                href="#categories"
                                className="premium-secondary-action"
                            >
                                Ver categorías
                            </a>

                        </div>

                    </div>

                </div>


                <div className="premium-hero-trust">

                    {
                        benefits.map(
                            function(benefit) {

                                return (
                                    <article
                                        className="premium-trust-item"
                                        key={benefit.title}
                                    >

                                        <span className="premium-trust-icon">
                                            {benefit.icon}
                                        </span>


                                        <div>

                                            <strong>
                                                {benefit.title}
                                            </strong>

                                            <p>
                                                {benefit.text}
                                            </p>

                                        </div>

                                    </article>
                                );

                            }
                        )
                    }

                </div>

            </div>

        </section>
    );

}

export default PremiumHero;
