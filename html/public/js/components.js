export const header = `<!-- ye tab dikhega jab offline hoga user -->
<div class="cx-offline-banner" id="cx-offline-banner">
    <div class="cx-offline-message">
        <i class="fa-solid fa-circle-exclamation"></i>
        <p>
            <strong>You are Currently offline</strong>
            <span>• Browse seamlessly once you are back online.</span>
        </p>
    </div>

    <button class="cx-offline-close" id="cx-offline-close" aria-label="Close offline banner">
        <i class="fa-solid fa-xmark"></i>
    </button>
</div>



<!-- Nearest Store wala strip ka code ye hai -->
<div class="cx-top-strip">
    <div class="cx-top-strip-content">
        <i class="fa-solid fa-store"></i>
        <span>Nearest Store: Use your current location</span>
        <i class="fa-solid fa-angle-right"></i>
    </div>
</div>






<!-- This is our Actual Header -->
<header id="header-container">

    <div>
        <span>
            <div id="toggleSidebar" class="cx-header-btn">
                <i class="fa-solid fa-bars-staggered"></i>
                <span>
                    Menu
                </span>
            </div>
            <a href="/html/index.html"><img class="logo-img" src="/html/public/images/logo.png" alt="CEX"
                    class="mx-3 h-12" /></a>
        </span>
        <input id="cx-middle-search-bar" type="search" placeholder="What you want to buy?">

        <span>
            <div id="openModal" class="cx-header-btn">
                <i class="fa-regular fa-user"></i>
                <span>Account</span>
            </div>
            <a class="cx-header-btn" href="/html/basket.html" style="text-decoration: none;">
                <i class="fa-solid fa-bag-shopping"></i>
                <span>
                    Basket
                </span>
            </a>


            <a href="sell.html">
                <button class="cx-sell-btn">
                    Sell to CEX
                </button>
            </a>
        </span>
    </div>

    <input id="second-row-search-bar" style="width: 85%; margin-top: 24px;" type="search"
        placeholder="What you want to buy?">

    <nav id="nav-container">
    </nav>


    <!-- ############ leftsidebar  ############# -->
    <aside class="cx-left-sidebar" id="leftSidebar">
        <h2>
            <span class="cx-leftsidebar-heading">Menu</span>
            <i class="fa-solid fa-x" id="closeSidebar"></i>
        </h2>

        <h2 class="cx-leftsidebar-heading" style="margin-top: 30px;margin-bottom: 20px;">
            Buy
        </h2>


        <div class="cx-sidebar-catbox" id="cx-leftsidebar-catbox">
        </div>

        <hr>

        <h2>
            <span class="cx-leftsidebar-heading" style="margin-top: 20px;">Sell</span>
        </h2>
        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Trade in
            Your
            Item</button>

        <hr>

        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Find a
            Store</button>
        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Support</button>
        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Careers</button>
        <button class="cx-sidebar-catbox-btn"
            style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Franchising</button>
        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Repairs</button>
        <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">About
            CEX</button>


    </aside>

    <!-- ############ Signin Model  ############# -->
    <div class="cx-auth-modal-overlay" id="cxauthmodal">
        <div class="cx-auth-modal">

            <h2 class="cx-auth-modal-heading">
                <span id="authTitle">Account sign in</span>
                <button type="button" id="closeModal">&times;</button>
            </h2>

            <!-- sign in / sign up ka HTML yahan JS inject karega -->
            <div class="cx-auth-modal-content" id="authBody"></div>

        </div>
    </div>
</header>`;



export const footer = `<footer class="cx-main-footer" id="footer-container"><!-- Top Footer -->
<div class="cx-footer-top">

    <div class="cx-footer-links">
        <h3>About</h3>
        <a href="#">About Us</a>
        <a href="#">Sell an item</a>
        <a href="#">Careers</a>
        <a href="#">Franchising</a>
        <a href="#">CeX Blog</a>
        <a href="#">Press</a>
    </div>

    <div class="cx-footer-links">
        <h3>Support</h3>
        <a href="#">Find a store</a>
        <a href="#">Repairs</a>
        <a href="#">Contact Us</a>
        <a href="#">FAQ</a>
    </div>

    <div class="cx-footer-links">
        <h3>Legal</h3>
        <a href="#">Terms and Conditions</a>
        <a href="#">Cookies Policy</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Manage Cookies</a>
    </div>

    <div class="cx-footer-socials">
        <a href="#" class="instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="#" class="facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="#" class="youtube"><i class="fa-brands fa-youtube"></i></a>
        <a href="#" class="twitter"><i class="fa-brands fa-x-twitter"></i></a>
    </div>

</div>


<div class="cx-footer-bottom">

    <p>
        © All site contents copyright 1999-2026, CeX Ltd.
        All trademarks acknowledged. E&OE.
    </p>

    <div class="cx-footer-apps">

        <a href="#" class="cx-app-download">
            <i class="fa-brands fa-apple"></i>
            <span>
                <small>Download on the</small>
                App Store
            </span>
        </a>

        <a href="#" class="cx-app-download">
            <i class="fa-brands fa-google-play"></i>
            <span>
                <small>GET IT ON</small>
                Google Play
            </span>
        </a>

    </div>

</div>



<button class="cx-back-to-top" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
    <i class="fa-solid fa-chevron-up"></i>
</button> </footer>`







export const cxSellHeader = `<div class="cx-offline-banner" id="cx-offline-banner">
    <div class="cx-offline-message">
        <i class="fa-solid fa-circle-exclamation"></i>
        <p>
            <strong>You are Currently offline</strong>
            <span>• Browse seamlessly once you are back online.</span>
        </p>
    </div>

    <button class="cx-offline-close" id="cx-offline-close" aria-label="Close offline banner">
        <i class="fa-solid fa-xmark"></i>
    </button>
</div>




<header>
    <div>
    <span>
        <div id="toggleSidebar" class="cx-header-btn">
            <i class="fa-solid fa-bars-staggered"></i>
            <span>
                Menu
            </span>
        </div>
        <a href="/html/index.html"><img class="logo-img" src="/html/public/images/logo.png" alt="CEX"
                class="mx-3 h-12" /></a>
    </span>
    <input id="cx-middle-search-bar" type="search" placeholder="What you want to buy?">

    <span>
        <div id="openModal" class="cx-header-btn">
            <i class="fa-regular fa-user"></i>
            <span>Account</span>
        </div>
        <a class="cx-header-btn" href="/html/basket.html" style="text-decoration: none;">
            <i class="fa-solid fa-bag-shopping"></i>
            <span>
                Basket
            </span>
        </a>


        <button class="cx-sell-btn">
            Buy from CEX
        </button>
    </span>
</div>


<div class="cx-sell-main-section">

    <h1>Make money selling to CeX</h1>

    <p class="cx-sell-subtitle">
        Find the product you'd like to trade-in for cash or voucher
    </p>

    <div class="cx-sell-search-container">
        <input type="search" placeholder="What do you want to sell?">
        <i class="fa-solid fa-magnifying-glass"></i>
    </div>

    <p class="cx-sell-category-heading">
        Or find your item from selected categories below
    </p>

    <div class="cx-sell-category-container" id="cx-sell-cat-container">

        <!-- 14 cats chahiye total -->
        <!-- <div class="cx-sell-category-card">
            <div class="cx-sell-category-img">
                <img src="images/iphone.png" alt="iPhone">
            </div>
            <h3>iPhones Non Working</h3>
        </div> -->

    </div>

</div>


<!-- ############ leftsidebar  ############# -->
<aside class="cx-left-sidebar" id="leftSidebar">
    <h2>
        <span class="cx-leftsidebar-heading">Menu</span>
        <i class="fa-solid fa-x" id="closeSidebar"></i>
    </h2>

    <h2 class="cx-leftsidebar-heading" style="margin-top: 30px;margin-bottom: 20px;">
        Buy
    </h2>


    <div class="cx-sidebar-catbox" id="cx-leftsidebar-catbox">
    </div>

    <hr>

    <h2>
        <span class="cx-leftsidebar-heading" style="margin-top: 20px;">Sell</span>
    </h2>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Trade in
        Your
        Item</button>

    <hr>

    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Find a
        Store</button>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Support</button>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Careers</button>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Franchising</button>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">Repairs</button>
    <button class="cx-sidebar-catbox-btn" style="width: 100%;margin-top: 20px;margin-bottom: 20px;">About
        CEX</button>


</aside>

<!-- ############ Signin Model  ############# -->
<div class="cx-auth-modal-overlay" id="cxauthmodal">
    <div class="cx-auth-modal">

        <h2 class="cx-auth-modal-heading">
            <span id="authTitle">Account sign in</span>
            <button type="button" id="closeModal">&times;</button>
        </h2>

        <!-- sign in / sign up ka HTML yahan JS inject karega -->
        <div class="cx-auth-modal-content" id="authBody"></div>

    </div>
</div>
</header>`