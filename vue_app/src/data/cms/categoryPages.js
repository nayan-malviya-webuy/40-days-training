export default [
    {
        superCatId: 1,
        suparCatName: "Gaming",
        slug: "gaming",
        enable: true,
        content: {
            banner: {
                innerText: "Explore gaming products",
                bannerImages: [
                    { src: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1600" },
                    // { src: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1600" }
                ],
                frameImage: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800",
                enable: true
            },
            relatedCats: {
                title: "Related Gaming Categories",
                endpoint: "products/search?q=gaming&limit=19&select=category,thumbnail",
                enable: true
            },
            sections: [
                {
                    title: "Gaming Hot Products",
                    endpoint: "/products/search?q=gaming&limit=8",
                    enable: true
                },
                {
                    title: "Top Sellers",
                    endpoint: "/products?sortBy=rating&order=desc&limit=8",
                    enable: true
                }
            ]
        }
    },
    {
        superCatId: 2,
        suparCatName: "Phones",
        slug: "phones",
        enable: true,
        content: {
            banner: {
                innerText: "Explore smartphones and accessories",
                bannerImages: [
                    { src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600" }
                ],
                frameImage: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
                enable: true
            },
            relatedCats: {
                title: "Related Phone Categories",
                endpoint: "products/category/smartphones?limit=19&select=category,thumbnail",
                enable: true
            },
            sections: [
                {
                    title: "Phones Hot Products",
                    endpoint: "/products/category/smartphones?limit=8",
                    enable: true
                },
                {
                    title: "Top Sellers",
                    endpoint: "/products/category/smartphones?sortBy=rating&order=desc&limit=8",
                    enable: true
                }
            ]
        }
    },
    {
        superCatId: 3,
        suparCatName: "Computing",
        slug: "computing",
        enable: true,
        content: {
            banner: {
                text: "Explore laptops and computing devices",
                bannerImages: [
                    { src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1600" },
                    // { src: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1600" }
                ],
                // frameImage: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
                enable: true
            },
            relatedCats: {
                title: "Related Computing Categories",
                endpoint: "products/category/laptops?limit=19&select=category,thumbnail",
                enable: true
            },
            sections: [
                {
                    title: "Computing Hot Products",
                    endpoint: "/products/category/laptops?limit=8",
                    enable: true
                },
                {
                    title: "Top Sellers",
                    endpoint: "/products/category/laptops?sortBy=rating&order=desc&limit=8",
                    enable: true
                }
            ]
        }
    },
    {
        superCatId: 4,
        suparCatName: "Electronics",
        slug: "electronics",
        enable: true,
        content: {
            banner: {
                text: "Explore electronics and accessories",
                bannerImages: [
                    { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600" }
                ],
                frameImage: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
                enable: true
            },
            relatedCats: {
                title: "Related Electronics Categories",
                endpoint: "products/category/mobile-accessories?limit=19&select=category,thumbnail",
                enable: true
            },
            sections: [
                {
                    title: "Electronics Hot Products",
                    endpoint: "/products/category/mobile-accessories?limit=8",
                    enable: true
                },
                {
                    title: "Top Sellers",
                    endpoint: "/products?sortBy=rating&order=desc&limit=8",
                    enable: true
                }
            ]
        }
    }
]