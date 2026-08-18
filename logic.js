let cartCount = 0;
let wishlistCount = 0;
let cart = [];
let wishlist = [];
let favorites = [];
//Hero Section 
function scrollToProducts() {
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
}

//category Section
function filterCategory(category) {
    if (category === "All") {
        displayfilteredProducts(products);
        return;
}
const filteredProducts = products.filter(function(product) {
    return product.category === category;
});
displayfilteredProducts(filteredProducts);
}

//Products Section
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        category: "Electronics",
        rating: 4.5,
        image: "https://i.pinimg.com/736x/54/1e/4b/541e4b41b769e13491d4dff9fb4ebc18.jpg"
    },
    {
        id: 2,
        name:"Smart Watch",
        price: 2999,
        category: "Electronics",
        rating: 4.4,
        image: "https://i.pinimg.com/736x/d7/bf/d9/d7bfd9d656d1aaeb7cd24fb5a1149845.jpg"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1499,
        category: "Shoes",
        rating: 4.3,
        image: "https://i.pinimg.com/736x/94/d9/a7/94d9a7d094e22598d71b82b0ffb8607f.jpg"
    },
    {
       id: 4,
       name: "Men's Jacket",
       price: 799,
       category: "Fashion",
       rating: 4.1,
       image: "https://i.pinimg.com/736x/f7/3e/ae/f73eae0eaeb6b0f563f3cff6c1371524.jpg"
    },
    {
       id: 5,
       name: "leather backpack",
       price: 1599,
       category: "Accessories",
       rating: 4.4,
       image: "https://i.pinimg.com/1200x/1e/a7/3e/1ea73e59b47c7f368354c1c65adbb7a8.jpg"
    },
    {
         id: 6,
         name: "Sun Glasses",
         price: 999,
         category: "Accessories",
         rating: 4.0,
         image: "https://i.pinimg.com/736x/c1/73/bd/c173bd84481e535bde1f446862e950d6.jpg"
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        price: 1499,
        category: "Electronics",
        rating: 4.5,
        image: "https://i.pinimg.com/736x/08/93/6d/08936d64e34104f56b2e18e82328c2fa.jpg"
    },
    {
        id: 8,
        name: "Denim Jeans",
        price: 1299,
        category: "Fashion",
        rating: 4.6,
        image: "https://i.pinimg.com/736x/f0/f9/bb/f0f9bb1a53d5557f6799437dd245394d.jpg"
    },
    {
        id: 9,
        name: "shirt",
        price: 999,
        category: "Fashion",
        rating: 4.6,
        image: "https://i.pinimg.com/736x/1a/81/12/1a8112a55105cf0a636eea0f16bee1d4.jpg"
    },
    {
        id: 10,
        name: "laptop",
        price: 150000,
        category: "Electronics",
        rating: 4.8,
        image: "https://i.pinimg.com/736x/34/ac/fc/34acfc477180ab0ec808fce348789b7b.jpg"
    },
    {
        id: 11,
        name: "Bracelet",
        price: 1599,
        category: "Accessories",
        rating: 4.6,
        image: "https://i.pinimg.com/1200x/5f/e5/d5/5fe5d543f34ff707d1f31ccd50223922.jpg"
    },
    {
        id: 12,
        name: "Formal Wear",
        price: 1999,
        category: "Shoes",
        rating: 5.0,
        image: "https://i.pinimg.com/736x/22/cb/66/22cb664e41153af56bb10aad6188e247.jpg"
    }

];
 function displayProducts() {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "";
  
  for (const product of products) {
    const card = document.createElement("div");
    card.className = "product-card";
    
    card.innerHTML = `
      <div class="product-image-container">
        <button class="wishlist-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
          ❤️
        </button>
        <img src="${product.image}" alt="${product.name}" class="product-image">
      </div>
      
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-rating">★ ${product.rating}</p>
        <p class="product-price">₹${product.price}</p>
        <button class="add-cart" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;
    
    container.appendChild(card);
  }
}

 displayProducts() ;

 //Add to cart

 function addToCart(productId) {
    const product = products.find(function(product){
        return product.id === productId;
    });
    cart.push(product);
    updateCartCount();
    displayCart();
    alert(`${product.name} has been added to your cart!`);
    
 }

 //Update cart count


 function updateCartCount() {
    let count = 0;
    for (const product of cart) {
        count++;
    }
    // Update the cart count display
    document.getElementById("cartCount").textContent = count;
 }

 //Search Products
 function searchProducts() {
    const searchText = document.getElementById("searchInput").value.toLowerCase().trim();
    const filteredProducts = products.filter(function(product) {
        return (
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );
    });
    if (filteredProducts.length === 0){
        const container = document.getElementById("productsContainer");
        container.innerHTML = `
        <div class = "no-product">
        <h2>❌ No Such Product Found</h2>
        <p>Try searching for another product.</p>
        </div>
        `;

        return;
    }
    displayfilteredProducts(filteredProducts);
 }

 //display search results

 function displayfilteredProducts(filteredProducts) {
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";
    for (const product of filteredProducts) {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-rating">Rating: ${product.rating}</p>
        <p class="product-price">₹${product.price}</p>
        <button 
        class="add-cart"
        onclick="addToCart(${product.id})">
        Add to Cart
        </button>
        `;
        container.appendChild(card);
    }
 }


 //Add to Wishlist
 function addToWishlist(productId) {
    const product = products.find(function(product){
        return product.id === productId;
    });
    const alreadyExists = wishlist.some(function(item){
        return item.id === productId;
    })
    if(alreadyExists){
        alert("Product is already in wishlist!");
        return;
    }
    wishlist.push(product);
    updateWishlistCount();
    alert(`${product.name} has been added to your wishlist!`);
 }

 //Update wishlist count


 function updateWishlistCount() {
    let count = 0;
    for (const item of wishlist) {
        count++;
    }
    document.getElementById("wishlistCount").textContent = count;
 }

 //Show Cart
 function showCart(){
    const cartSection = 
    document.getElementById("cartSection");
    cartSection.scrollIntoView({
        behavior: "smooth"
    });
    displayCart();
 }

 function displayCart(){
    const container = document.getElementById("cartContainer");
    container.innerHTML = "";
    if(cart.length === 0){
        container.innerHTML = `
        <p class="empty-cart">
        your cart is empty
        </p>`;
        document.getElementById("cartTotal")
        .textContent = "0";
        return; 
    }
    
    let total = 0;
    for(const product of cart){
        total = total + product.price;
        const cartItem = document.createElement("div");
        cartItem.className="cart-item";
        cartItem.innerHTML = `
        <img
        src = "${product.image}"
        alt = "${product.name}">
        <div class="cart-item-details">
            <h3>
            ${product.name}
            </h3>
            <p>
            ${product.category}
            </p>
            <p>
            ${product.price}
            </p>
        </div>
        `;
        container.appendChild(cartItem);
    }
    document.getElementById("cartTotal").textContent = total;
 }

 function checkout(){
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    alert("🎉Order placed successfully!");
    cart = [];
    updateCartCount();
    displayCart();
 }
 