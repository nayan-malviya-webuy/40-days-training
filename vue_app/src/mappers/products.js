export function productForCarousel(products) {
    return products.map((product) => {
        return {
            id: product.id,
            name: product.title,
            category: product.category,
            price: `£${product.price.toFixed(2)}`,
            rating: product.rating,
            image: product.thumbnail,
            badge: 'https://uk.static.webuy.com/images/category/uk_badge.png'
        };
    });
}