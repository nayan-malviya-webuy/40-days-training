<template>
    <footer class="relative bg-black px-[5.2%] pt-[65px] pb-[35px] text-white max-md:px-5 max-md:pt-10 max-md:pb-[100px]">

        <!-- Top Footer -->
        <div class="grid grid-cols-[1.2fr_1.2fr_1.2fr_1fr] gap-[30px] border-b border-[#444] pb-[35px] max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-[35px]">

            <div class="flex flex-col gap-[17px]">
                <h3 class="mb-[3px] text-left text-[19px] text-white">About</h3>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">About Us</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Sell an item</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Careers</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Franchising</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">CeX Blog</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Press</a>
            </div>

            <div class="flex flex-col gap-[17px]">
                <h3 class="mb-[3px] text-left text-[19px] text-white">Support</h3>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Find a store</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Repairs</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Contact Us</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">FAQ</a>
            </div>

            <div class="flex flex-col gap-[17px]">
                <h3 class="mb-[3px] text-left text-[19px] text-white">Legal</h3>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Terms and Conditions</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Cookies Policy</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Privacy Policy</a>
                <a href="#" class="w-fit text-base text-[#eee] no-underline hover:underline transition-colors duration-300 hover:text-white max-[420px]:text-sm">Manage Cookies</a>
            </div>

            <div class="flex items-start justify-end gap-5 max-md:justify-start">
                <a href="#" class="flex size-8 items-center justify-center rounded-full bg-[#e6007e] text-[17px] text-white no-underline">
                    <i class="fa-brands fa-instagram"></i>
                </a>
                <a href="#" class="flex size-8 items-center justify-center rounded-full bg-[#1877f2] text-[17px] text-white no-underline">
                    <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a href="#" class="flex size-8 items-center justify-center rounded-full bg-[#ff0000] text-[17px] text-white no-underline">
                    <i class="fa-brands fa-youtube"></i>
                </a>
                <a href="#" class="flex size-8 items-center justify-center rounded-full bg-white text-[17px] text-black no-underline">
                    <i class="fa-brands fa-x-twitter"></i>
                </a>
            </div>

        </div>

        <!-- Bottom Footer -->
        <div class="pt-[30px] text-center">

            <p class="mb-8 text-sm leading-relaxed">
                © All site contents copyright 1999-2026, CeX Ltd.
                All trademarks acknowledged. E&OE.
            </p>

            <div class="flex justify-center gap-[22px] max-md:flex-wrap">

                <a href="#" class="flex items-center gap-[10px] rounded-[7px] border border-[#999] px-[13px] py-[7px] text-[21px] leading-tight text-white no-underline">
                    <i class="fa-brands fa-apple text-[32px]"></i>
                    <span class="flex flex-col text-left font-semibold">
                        <small class="text-[10px] font-normal">Download on the</small>
                        App Store
                    </span>
                </a>

                <a href="#" class="flex items-center gap-[10px] rounded-[7px] border border-[#999] px-[13px] py-[7px] text-[21px] leading-tight text-white no-underline">
                    <i class="fa-brands fa-google-play text-[32px]"></i>
                    <span class="flex flex-col text-left font-semibold">
                        <small class="text-[10px] font-normal">GET IT ON</small>
                        Google Play
                    </span>
                </a>

            </div>

        </div>

        <!-- Back To Top -->
        <button
            type="button"
            aria-label="Back to top"
            
            class="absolute right-[25px] bottom-[25px] flex size-[60px] cursor-pointer items-center justify-center rounded-full border-2 border-[#aaa] bg-white text-lg text-[#aaa] transition-colors duration-300 hover:bg-gray-200 max-md:right-[15px] max-md:bottom-[15px] max-md:size-[45px]"
        >
            <i class="fa-solid fa-chevron-up"></i>
        </button>

    </footer>
</template>

<!-- @click="window.scrollTo({ top: 0, behavior: 'smooth' })" -->