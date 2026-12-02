<template>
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
</template>