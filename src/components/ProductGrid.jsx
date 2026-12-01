import ProductCard
    from "./ProductCard";


function ProductGrid(props) {

    return (
        <section
            id="product-results"
            className="products-section"
        >

            


            {
                props.products.length > 0
                    ? (
                        <div className="products-grid">

                            {
                                props.products.map(
                                    function(product) {

                                        return (
                                            <ProductCard
                                                key={product.id}
                                                product={product}
                                                onAddToCart={
                                                    props.onAddToCart
                                                }
                                            />
                                        );

                                    }
                                )
                            }

                        </div>
                    )
                    : (
                        <div className="empty-state">

                            <span>
                                ⌕
                            </span>

                            <h3>
                                No encontramos productos.
                            </h3>

                            <p>
                                Intenta con otra búsqueda
                                o selecciona otra categoría.
                            </p>

                        </div>
                    )
            }

        </section>
    );

}

export default ProductGrid;
