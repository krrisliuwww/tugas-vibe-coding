document.addEventListener('DOMContentLoaded', () => {
    // 1. Simple Shopping Cart functionality
    const cartButton = document.getElementById('cart-button');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const newsletterForm = document.getElementById('newsletter-form');
    
    let cartItemCount = 0;

    // Function to update the cart count display
    const updateCartDisplay = () => {
        cartButton.textContent = `Cart (${cartItemCount})`;
    };

    // Event listeners for Add to Cart buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartItemCount++;
            updateCartDisplay();
            const productName = button.getAttribute('data-product');
            
            // Subtle, positive feedback to the user
            alert(`${productName} successfully added to your cart! Total items: ${cartItemCount}`);
        });
    });

    // Event listener for Cart Button (simple placeholder)
    cartButton.addEventListener('click', () => {
        if (cartItemCount > 0) {
            alert(`Your cart currently has ${cartItemCount} item(s). Proceed to checkout!`);
        } else {
            alert('Your cart is empty. Time to find some delicious treats!');
        }
    });

    // 2. Newsletter Subscription functionality
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default form submission
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;

        // Basic email validation check (optional, but good practice)
        if (email && email.includes('@') && email.includes('.')) {
            alert(`Thank you for subscribing, ${email}! You'll receive the latest news and promotions from The Sweet Spot.`);
            emailInput.value = ''; // Clear the input field
        } else {
            alert('Please enter a valid email address.');
        }
    });

    // Initialize cart display on load
    updateCartDisplay();
});