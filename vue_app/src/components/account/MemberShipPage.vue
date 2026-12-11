<!-- MemberShip Card Page  user/Account -->


<script setup>
import logo from '@/assets/images/logo.png'
const membership = {
    name: 'Nayan Malviya',
    number: '9029 0212 7737 7089 88',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=902902127737708988',
    backgroundImage: '/src/assets/images/logo.png'
}
</script>

<template>
    <div class="w-full">

        <!-- Page Heading -->
        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Membership Card
        </h2>

        <!-- Membership Card -->
        <div
            class="relative w-full max-w-[630px] aspect-[1.59] rounded-[20px] overflow-hidden border border-gray-300 shadow-sm bg-red-600"
            :style="{
                // backgroundImage: `url(${membership.backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }"
        >

            <!-- Background Overlay -->
            <div class="absolute inset-0 bg-gradient-to-r from-red-950/40 via-red-700/20 to-red-600/30">
            </div>

            <!-- Card Content -->
            <div class="relative z-10 h-full p-[3%] flex flex-col justify-between text-white">

                <!-- Top Section -->
                <div class="flex items-center gap-4">

                    <!-- CeX Logo Placeholder -->
                     <img class="w-15" :src="logo" alt="Log img">
                    <!-- <div class="text-3xl font-black italic tracking-tighter
                                border-2 border-white rounded-full px-2
                                leading-none">
                        
                    </div> -->

                    <h3 class="text-lg md:text-xl font-semibold">
                        Membership
                    </h3>

                </div>

                <!-- Bottom Section -->
                <div class="flex items-end justify-between gap-3">

                    <!-- QR Code -->
                    <div class="bg-white p-1.5 rounded-sm shrink-0">
                        <img
                            :src="membership.qrCode"
                            alt="Membership QR Code"
                            class="w-[90px] h-[90px] sm:w-[130px] sm:h-[130px] md:w-[180px] md:h-[180px] object-contain"
                        />
                    </div>

                    <!-- Member Details -->
                    <div class="text-right font-semibold text-sm sm:text-base md:text-xl pb-1">
                        <p class="mb-1">
                            {{ membership.name }}
                        </p>

                        <p class="whitespace-nowrap">
                            {{ membership.number }}
                        </p>
                    </div>

                </div>

            </div>
        </div>

    </div>
</template>
