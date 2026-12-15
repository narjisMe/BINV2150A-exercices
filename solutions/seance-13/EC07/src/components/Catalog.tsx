import { useState } from "react";

interface CartItem{
    productId : number;
    quantity : number;
}

const products = [
    { id: 1, name: "Pomme", price: 1 },
    { id: 2, name: "Pain", price: 2 },
    { id: 3, name: "Lait", price: 3 },
    { id: 4, name: "Fromage", price: 5 },
    { id: 5, name: "Chocolat", price: 4 },
];

function Catalog() {

    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (productId: number) => {
        const existing = cart.find((item) => item.productId === productId);
        if (existing === undefined) {
        setCart([...cart, {productId: productId, quantity: 1}]);
        }else{
            setCart(
                cart.map((item)=> {
                    if (item.productId === productId) {
                        return { ...item, quantity: item.quantity + 1 };
                    }
                    return item;
                })
            );
        }


    };

    // Retirer : on garde toutes les lignes SAUF celle du produit cliqué.
    // filter crée une nouvelle liste, on ne modifie jamais l'ancienne.
    const removeFromCart = (productId: number) => {
        setCart(cart.filter((item) => item.productId !== productId));
    };

    const increaseQuantity = (productId: number) => {
        const updated = cart.map((ligne) => {
            if(ligne.productId === productId){
                return {...ligne, quantity : ligne.quantity + 1};
            }
            return ligne;
        })
        setCart(updated);
    }

    // − : on crée une nouvelle liste où la ligne du produit a 1 de moins,
    // puis on enlève les lignes dont la quantité est tombée à 0.
    const decreaseQuantity = (productId: number) => {
        const updated = cart.map((item) => {
            if (item.productId === productId) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        });
        setCart(updated.filter((item) => item.quantity > 0));
    };

    const total = cart.reduce((tirelire, ligne) => {
        const produit = products.find((p) => p.id === ligne.productId);
        if (produit === undefined) {
          return tirelire;
        }
        return tirelire + produit.price * ligne.quantity;
      }, 0);

    return(
        <div>
            <h2>Catalogue</h2>
            {products.map((product) => (
                <div key={product.id}>
                    {product.id} - {product.name} : {product.price} €
                    <button onClick={()=> addToCart(product.id)}>Ajouter au panier</button>
                </div>
            ))}

            <h2>Panier</h2>
            {cart.map((item)=>{
                const product = products.find((p)=> p.id === item.productId);
                if(product === undefined){
                    return null;
                }
                return (
                    <div key={item.productId}>
                        {product.name} x {item.quantity} = {product.price * item.quantity} €
                        {/* Chaque bouton envoie l'id du produit de CETTE ligne à sa fonction.
                            + réutilise addToCart : le produit est déjà dans le panier, donc quantité + 1. */}
                        <button onClick={() => increaseQuantity(item.productId)}>+</button>
                        <button onClick={() => decreaseQuantity(item.productId)}>−</button>
                        <button onClick={() => removeFromCart(item.productId)}>Retirer</button>
                    </div>
                    
                );
            }

            
        )}
        <p>Total : {total} €</p>
        </div>
    )
}

export default Catalog;