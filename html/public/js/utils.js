import { fetchProducts, fetchCategories } from "./service.js";
import { header, footer, cxSellHeader } from "./components.js";

export function getCategoryPageBanner() {
    return `
        <section class="cx-home-section home-top-banners-section cx-cat-page-banner">
            <div class="buy-banner" style="width: 100%;">
                <div class="buy-banner-inner">
                    <!-- <img src="" alt="" "> -->
                    <div class="cx-home-innner-banner-slide-box">
                        <i class=" fa-solid fa-chevron-left cx-slide-btn"></i>
                        <i class="fa-solid fa-chevron-right cx-slide-btn"></i>
                    </div>
                </div>
            </div>
        </section>
    `
}


export function CatPageSection(section, index){
    return `
        <section class="cx-home-section" >
            <h2 class="cx-section-heading">${section.title}</h2>

            <div class="section-products-box slide-product-cont" id="${'cat-sec-' + index}">

            </div>

        </section>
    `
}

export function catPageCategoriesSec(){
    return `<div class="cx-sell-category-container" id="cx-catpage-cat-section">
        </div>`
}






export function renderProduct(cid, { thumburl, title, rating, category, price }) {
    try {
        const container = document.getElementById(cid);
        if (!container) throw new Error(`Container "${cid}" not found!`);

        const productHTML = `
            <div class="cx-product-card">
                <div class="pcard-img-box">
                    <img src="public/images/5_year_badge.png" alt="5 Year Warranty" class="product-card-badge">
                    <img class="product-img" src="${thumburl}" alt="${title}">
                    <i class="fa-regular fa-heart product-card-wish-btn"></i>
                </div>

                <div class="product-card-info">
                    <div class="product-card-rating">
                        <i class="fa-solid fa-star"></i>
                        <span>${rating}</span>
                    </div>
                    <p class="product-card-category">${category}</p>
                    <h3 class="product-card-title">${title}</h3>
                    <div class="product-card-footer">
                        <h2 class="product-card-price">$${price}</h2>
                        <button class="product-card-cart-btn">
                            <i class="fa-solid fa-basket-shopping"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", productHTML);
    } catch (error) {
        console.error("Product Rendering Error:", error);
    }
}

export function renderCat(cid, name, image) {
    try {
        const container = document.getElementById(cid);
        if (!container) throw new Error(`Container "${cid}" not found!`);

        const catHTML = `

        <div class="cx-sell-category-card">
            <div class="cx-sell-category-img">
                <img src="${image}" alt="iPhone">
            </div>
            <h3>${name}</h3>
        </div>
        `;
        container.insertAdjacentHTML("beforeend", catHTML);
    } catch (error) {
        console.error("Category Rendering Error:", error);
    }
}

export async function fetchAndRender(contId, url) {
    const container = document.getElementById(contId);
    if (!container) return console.error(`Container "${contId}" not found!`);

    const result = await fetchProducts(url);

    if (!result || !result.products || result.products.length === 0) {
        container.innerHTML = "<span>Products not found</span>";
        return;
    }

    result.products.forEach(product => {
        renderProduct(contId, {
            thumburl: product.thumbnail,
            title: product.title,
            rating: product.rating,
            category: product.category,
            price: product.price
        });
    });
}



export async function fetchAndRenderCats(contId, endopoint='products?limit=19&select=category,thumbnail') {
    console.log(endopoint)
    const container = document.getElementById(contId);
    if (!container) return console.error(`Container "${contId}" not found!`);
    
    const result = await fetchCategories(endopoint);
    
    if (!result || !result.products || result.products.length === 0) {
        container.innerHTML = "<span>Products not found</span>";
        return;
    }
    

    for(let prod of result.products){
        renderCat(contId, prod.category, prod.thumbnail);
    }
}


export function injectHeader() {
    document.body.insertAdjacentHTML("afterbegin", header);
}

export function injectFooter() {
    document.body.insertAdjacentHTML("beforeend", footer);
}

export function injectCXSellHeader(){
    document.body.insertAdjacentHTML("afterbegin", cxSellHeader);
}