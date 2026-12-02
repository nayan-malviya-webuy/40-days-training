<template>
    <aside class="cx-left-sidebar" >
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
</template>

<style>

/* #################### sidebar code #################### */
.cx-left-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 400px;
    height: 100vh;
    max-width: 100vw;
    background-color: var(--secondary);
    z-index: 1000;
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px;
    padding: 36px;

    overflow-y: auto;
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;
    /* IE and Edge */

    transform: translateX(-100%);
    opacity: 0;
    pointer-events: none;

    transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
}

.cx-left-sidebar::-webkit-scrollbar {
    display: none;
    /* Chrome, Safari */
}

.cx-left-sidebar.open {
    transform: translateX(0);
    opacity: 1;
    pointer-events: auto;
}

body:has(.cx-left-sidebar.open)::before {
    content: "";
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 999;
}

.cx-left-sidebar>h2 {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.cx-left-sidebar>h2>i {
    font-size: 20px;
    font-weight: 600;
    color: rgb(20, 20, 20);
    cursor: pointer;
}

.cx-leftsidebar-heading {
    font-weight: 600;
    color: rgb(39, 39, 39);
}

.cx-sidebar-catbox {
    display: flex;
    flex-direction: column;
    justify-content: start;
    gap: 10px;
    margin-bottom: 20px;
}

.cx-sidebar-catbox>button,
.cx-sidebar-catbox-btn {
    height: 30px;
    background-color: transparent;
    border: none;
    outline: none;
    display: flex;
    justify-content: space-between;
    font-size: 16px;
    cursor: pointer;
}

/* ###################################################### */

</style>