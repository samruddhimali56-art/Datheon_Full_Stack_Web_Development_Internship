
# ShopEase – E-Commerce Store

## About the Project

ShopEase is a modern and responsive e-commerce storefront developed using HTML, CSS, and JavaScript.

It allows users to browse products, search for items, filter products by category, add products to a shopping cart, and complete a simulated checkout.

## Features

- Fetches products from FakeStoreAPI.
- Displays product images, names, prices, and ratings.
- Product search functionality.
- Category-based product filtering.
- Slide-out shopping cart drawer.
- Add and remove cart items.
- Increase and decrease product quantities.
- Cart data saved using LocalStorage.
- Automatic subtotal, tax, shipping, and total calculations.
- Simulated checkout with order confirmation.
- Responsive design for different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- FakeStoreAPI
- LocalStorage

## API Used

https://fakestoreapi.com/products

## Project Structure

```text
Task-4-E-Commerce-Store/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in VS Code.
3. Open index.html using Live Server.
4. Browse products and explore the shopping features.

## Cart Calculation

- Tax: 10% of subtotal.
- Shipping: $7.99 for orders below $100.
- Free shipping for orders of $100 or more.
- Total = Subtotal + Tax + Shipping.

## Note

This project uses a simulated checkout. It does not process real payments or place actual orders.

## Author

Samruddhi Mali

Developed as part of the Datheon Full Stack Web Development Internship.

