import {
    useState
} from "react";

import PetAdvisor from "./components/PetAdvisor.jsx";

import initialProducts
    from "./data/products.js";

import initialCategories
    from "./data/categories.js";


import PremiumHeader
    from "./components/PremiumHeader.jsx";

import PremiumHero
    from "./components/PremiumHero.jsx";

import CategoryShowcase
    from "./components/CategoryShowcase.jsx";

import EditorialBanner
    from "./components/EditorialBanner.jsx";

import SearchBar
    from "./components/SearchBar.jsx";

import ProductGrid
    from "./components/ProductGrid.jsx";

import PremiumClosing
    from "./components/PremiumClosing.jsx";

import CartDrawer
    from "./components/CartDrawer.jsx";

import CheckoutModal
    from "./components/CheckoutModal.jsx";

import PremiumFooter
    from "./components/PremiumFooter.jsx";

import PetRegistration
    from "./components/PetRegistration.jsx";

import { saveOwnerRegistration } from "./services/supabase.js";


import "./App.css";
import "./Premium.css";


function App() {

    const [products] =
        useState(initialProducts);


    const [categories] =
        useState(initialCategories);


    const [cartItems, setCartItems] =
        useState([]);


    const [isCartOpen, setIsCartOpen] =
        useState(false);


    const [isCheckoutOpen, setIsCheckoutOpen] =
        useState(false);


    const [isRegistrationOpen, setIsRegistrationOpen] =
        useState(false);


    async function handleSaveRegistration(registration) {
        await saveOwnerRegistration(registration);
        setIsRegistrationOpen(false);
        window.alert("¡Registro guardado correctamente en Elite Pets!");
    }


    const [search, setSearch] =
        useState("");


    const [
        selectedCategory,
        setSelectedCategory
    ] =
        useState(null);


    const filteredProducts =
        products.filter(
            function(product) {

                if (!product.active) {
                    return false;
                }


                const searchValue =
                    search
                        .trim()
                        .toLowerCase();


                const description =
                    product.description
                    || "";


                const matchesSearch =
                    searchValue === ""
                    ||
                    product.name
                        .toLowerCase()
                        .includes(searchValue)
                    ||
                    description
                        .toLowerCase()
                        .includes(searchValue);


                const matchesCategory =
                    selectedCategory === null
                    ||
                    Number(product.category_id)
                    === Number(selectedCategory);


                return (
                    matchesSearch
                    && matchesCategory
                );

            }
        );


    function handleAddToCart(product) {

        setCartItems(
            function(currentItems) {

                const existingItem =
                    currentItems.find(
                        function(item) {
                            return item.id === product.id;
                        }
                    );


                if (existingItem) {

                    return currentItems.map(
                        function(item) {

                            if (item.id === product.id) {

                                const nextQuantity =
                                    Math.min(
                                        item.quantity + 1,
                                        product.stock
                                    );


                                return {
                                    ...item,
                                    quantity: nextQuantity
                                };

                            }


                            return item;

                        }
                    );

                }


                return [
                    ...currentItems,
                    {
                        ...product,
                        quantity: 1
                    }
                ];

            }
        );


        setIsCartOpen(true);

    }


    function handleIncreaseCartItem(productId) {

        setCartItems(
            function(currentItems) {

                return currentItems.map(
                    function(item) {

                        if (item.id !== productId) {
                            return item;
                        }


                        return {
                            ...item,
                            quantity: Math.min(
                                item.quantity + 1,
                                item.stock
                            )
                        };

                    }
                );

            }
        );

    }


    function handleDecreaseCartItem(productId) {

        setCartItems(
            function(currentItems) {

                return currentItems
                    .map(
                        function(item) {

                            if (item.id !== productId) {
                                return item;
                            }


                            return {
                                ...item,
                                quantity:
                                    item.quantity - 1
                            };

                        }
                    )
                    .filter(
                        function(item) {
                            return item.quantity > 0;
                        }
                    );

            }
        );

    }


    function handleRemoveCartItem(productId) {

        setCartItems(
            function(currentItems) {

                return currentItems.filter(
                    function(item) {
                        return item.id !== productId;
                    }
                );

            }
        );

    }


    const cartCount =
        cartItems.reduce(
            function(total, item) {
                return total + item.quantity;
            },
            0
        );


    const cartSubtotal =
        cartItems.reduce(
            function(total, item) {

                return (
                    total
                    + Number(item.price)
                    * item.quantity
                );

            },
            0
        );


    function handleCheckout() {

        if (cartItems.length === 0) {
            return;
        }


        setIsCartOpen(false);

        setIsCheckoutOpen(true);

    }


    function handleOrderConfirmed() {

        setCartItems([]);

    }


    function handleCategoryChange(categoryId) {

        setSelectedCategory(
            categoryId
        );


        setTimeout(
            function() {

                const catalog =
                    document.getElementById(
                        "products"
                    );


                if (catalog) {

                    catalog.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            },
            100
        );

    }


    return (
        <>

            <PremiumHeader
                cartCount={cartCount}
                onCartClick={
                    function() {
                        setIsCartOpen(true);
                    }
                }
                onRegisterClick={
                    function() {
                        setIsRegistrationOpen(true);
                    }
                }
            />


            <main>

                <PremiumHero />


                <CategoryShowcase
                    categories={categories}
                    selectedCategory={
                        selectedCategory
                    }
                    onCategoryChange={
                        handleCategoryChange
                    }
                />


                <section
                    className="premium-catalog"
                    id="products"
                >

                    <div className="premium-section-header catalog-heading">

                        <div>

                            <span className="section-eyebrow">
                                CATÁLOGO ELITE PETS
                            </span>

                            <h2>
                                Consentirlos empieza aquí.
                            </h2>

                        </div>


                        <p>
                            Busca, filtra y descubre productos para el bienestar de perros y gatos.
                        </p>

                    </div>


                    <SearchBar
                        search={search}
                        onSearchChange={
                            setSearch
                        }
                        total={
                            filteredProducts.length
                        }
                    />


                    <ProductGrid
                        products={
                            filteredProducts
                        }
                        onAddToCart={
                            handleAddToCart
                        }
                    />

                </section>


                <EditorialBanner />
                <PetAdvisor />
                <PremiumClosing />

            </main>


            <CartDrawer
                isOpen={isCartOpen}
                items={cartItems}
                totalItems={cartCount}
                subtotal={cartSubtotal}
                onClose={
                    function() {
                        setIsCartOpen(false);
                    }
                }
                onIncrease={
                    handleIncreaseCartItem
                }
                onDecrease={
                    handleDecreaseCartItem
                }
                onRemove={
                    handleRemoveCartItem
                }
                onCheckout={
                    handleCheckout
                }
            />


            {
                isCheckoutOpen && (
                    <CheckoutModal
                        items={cartItems}
                        subtotal={cartSubtotal}
                        onConfirm={
                            handleOrderConfirmed
                        }
                        onClose={
                            function() {
                                setIsCheckoutOpen(false);
                            }
                        }
                    />
                )
            }


            {
                isRegistrationOpen && (
                    <PetRegistration
                        onClose={function() {
                            setIsRegistrationOpen(false);
                        }}
                        onSave={handleSaveRegistration}
                    />
                )
            }


            <PremiumFooter />

        </>
    );

}


export default App;
