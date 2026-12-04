function PremiumHeader(props) {

    return (
        <header className="premium-header">

            <div className="premium-header-inner">

                <a
                    href="#top"
                    className="premium-brand"
                >
                    <span className="premium-brand-mark">
                        🐾
                    </span>

                    <span className="premium-brand-copy">
                        <strong>Elite Pets</strong>
                        <small>TIENDA DE MASCOTAS</small>
                    </span>
                </a>


                <nav className="premium-nav">

                    <a href="#top">
                        Inicio
                    </a>

                    <a href="#categories">
                        Categorías
                    </a>

                    <a href="#products">
                        Catálogo
                    </a>

                    <a href="#about">
                        Nosotros
                    </a>

                </nav>


                <div className="premium-header-actions">

                    <button
                        type="button"
                        className="premium-register-button"
                        onClick={props.onRegisterClick}
                        aria-label={`Registrar propietario y mascotas. Registros guardados: ${props.registeredCount || 0}`}
                    >
                        <span aria-hidden="true">＋</span> Registrar mascota
                    </button>

                    <a className="premium-admin-button" href="#products">Ver productos</a>


                    <button
                        type="button"
                        className="premium-cart-button"
                        onClick={props.onCartClick}
                    >
                        <span>
                            Carrito
                        </span>

                        <strong>
                            {props.cartCount}
                        </strong>
                    </button>

                </div>

            </div>

        </header>
    );

}

export default PremiumHeader;
