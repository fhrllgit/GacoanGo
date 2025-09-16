<template>
    <div>
        <div class="w-full flex justify-center min-h-screen h-full">
            <div class="w-full sm:border sm:border-gray-200 max-w-lg">
                <div class="flex justify-between items-center px-5 py-5 shadow-lg fixed bg-white w-full max-w-lg mt-0">
                    <svg @click="$router.push('/order')" xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-7 cursor-pointer">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    <div class="flex items-center justify-center flex-1">
                        <h1 class="font-semibold">Pembayaran</h1>
                    </div>
                </div>
                <div class="px-5 mt-25">
                    <div
                        class="border border-pink-500 bg-pink-100 rounded-lg px-5 py-1.5 flex items-center justify-between">
                        <p class="text-[13px]">Tipe Pemesanan</p>
                        <div class="flex items-center gap-1 justify-center">
                            <h1 class="text-[13px] font-bold">Makan di tempat</h1>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                stroke="currentColor" class="size-4">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="px-5 mt-8">
                    <h1 class="font-bold">Informasi Pemesanan</h1>
                    <div class="mt-2">
                        <div class="mt-1">
                            <p class="text-sm pb-1">Nama Lengkap*</p>
                            <div
                                class="flex border px-3 py-3 rounded-xl border-gray-200 items-center gap-3 hover:border-pink-700">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="size-7 text-gray-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                                <input type="text" placeholder="Nama Lengkap"
                                    class="w-full placeholder:text-sm outline-0">
                            </div>
                        </div>
                        <div class="mt-8">
                            <p class="text-sm pb-1">Nomor Ponsel (untuk info promo)</p>
                            <div
                                class="flex border px-3 py-3 rounded-xl border-gray-200 items-center gap-3 hover:border-pink-700">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="size-7 text-gray-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                </svg>
                                <input type="text" placeholder="Nomor Ponsek"
                                    class="w-full placeholder:text-sm outline-0">
                            </div>
                        </div>
                        <div class="mt-8">
                            <p class="text-sm pb-1">Kirim struk ke email</p>
                            <div
                                class="flex border px-3 py-3 rounded-xl border-gray-200 items-center gap-3 hover:border-pink-700">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="size-7 text-gray-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                                <input type="text" placeholder="Email" class="w-full placeholder:text-sm outline-0">
                            </div>
                        </div>
                        <div class="mt-8">
                            <p class="text-sm pb-1">Nomor Meja*</p>
                            <div
                                class="flex border px-3 py-3 rounded-xl border-gray-200 items-center gap-3 hover:border-pink-700">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="size-7 text-gray-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                                <input type="text" placeholder="Nomor Meja"
                                    class="w-full placeholder:text-sm outline-0">
                            </div>
                        </div>
                    </div>
                </div>
                <!-- metod pembayaran -->
                <h1 class="bg-gray-100 py-1 mt-10"></h1>
                <div class=" py-3 px-5">
                    <h1 class="text-md font-bold">Metode Pembayaran</h1>
                    <div class="flex gap-3">
                        <div @click="openQris()"
                            :class="['border rounded-lg mt-5 px-3 flex flex-1/2 items-center cursor-pointer', qrisPayment ? 'border-pink-500' : 'border-gray-300']"
                            class="border border-gray-300 rounded-lg mt-5 px-3 flex flex-1/2 items-center cursor-pointer">
                            <img class="w-12 object-cover h-12 mt-1" src="../assets/img/paymentOnline.png" alt="">
                            <div
                                class="flex border-l border-l-pink-400 rounded-lg py-1.5 items-center justify-center sm:py-4 w-full">
                                <h1 class="text-sm text-center">Pembayaran Online</h1>
                            </div>
                        </div>
                        <div @click="openKasir()"
                            :class="['border rounded-lg mt-5 px-3 flex flex-1/2 items-center cursor-pointer', kasirPayment ? 'border-pink-500' : 'border-gray-300']"
                            class="border border-gray-300 rounded-lg mt-5 px-3 flex flex-1/2 items-center cursor-pointer">
                            <img class="w-12 object-cover h-12 mt-1" src="../assets/img/paymentOnline.png" alt="">
                            <div
                                class="flex border-l border-l-pink-400 rounded-lg py-4 items-center justify-center w-full">
                                <h1 class="text-sm text-center">Bayar di kasir</h1>
                            </div>
                        </div>
                    </div>
                </div>
                <h1 class="bg-gray-100 py-1 mt-2"></h1>
                <div class="px-5 mt-3 pb-40" v-if="qrisPayment">
                    <h1 class="sm:text-2xl text-lg font-light">Selesaikan Pembayaran</h1>
                    <div class="px-5 border mt-3 justify-center py-3 rounded-xl border-gray-300">
                        <div class="flex items-center justify-center">
                            <img class="w-8 h-8 object-cover" src="../assets/img/qris.png" alt="">
                            <p class="texet-sm ml-3">Qris</p>
                            <div class="flex w-full items-end justify-end">
                                <button @click="toggleActive()"
                                    :class="[
                                        'w-6 h-6 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all duration-300', isActive ? 'border-pink-500 p-1' : 'border-gray-300']">
                                    <span v-if="isActive" class="w-full h-full bg-pink-500 rounded-full"></span>
                                </button>
                            </div>
                        </div>
                        <div v-if="isActive" class="flex mt-3 w-full gap-2">
                            <div class="bg-pink-500 p-0.5 rounded-sm w-4 h-4 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="size-3 text-white">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                            </div>
                            <div class="w-full flex mt-0">
                                <p class="text-xs">Dengan menyelesaikan pesanan ini Anda setuju dengan <span
                                        class="text-xs font-bold underline hover:no-underline">Syarat dan Ketentuan
                                    </span>yang berlaku</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-if="kasirPayment" class="px-5 mt-5 pb-40 flex flex-col items-center justify-center">
                    <img class="sm:w-80 w-60 h-auto  object-cover" src="../assets/img/paymentKasir.png" alt="">
                    <p class="text-xs">Klik <span class="text-xs font-bold mt-2">'Bayar di Kasir'</span> lalu tunjukan
                        QR ke kasir.</p>
                </div>
            </div>
            <div class="w-full flex items-end justify-center fixed z-50 inset-0 bottom-0 pointer-events-none">
                <div class="w-full shadow-2xl max-w-lg pointer-events-auto">
                    <div
                        class="flex justify-between w-full items-center py-2 bg-gradient-to-r rounded-t-lg from-white to-amber-50 px-5 cursor-pointer">
                        <div class="flex items-center gap-5">
                            <svg class="size-5 text-pink-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                fill="currentColor">
                                <path
                                    d="M13.9461 2.09411C12.8248 1.13855 11.1756 1.13856 10.0544 2.0941L8.70636 3.24286C8.54619 3.37935 8.34705 3.46183 8.13728 3.47857L6.3718 3.61946C4.90327 3.73665 3.73714 4.90278 3.61995 6.3713L3.47907 8.13678C3.46234 8.34654 3.37983 8.54573 3.24334 8.70589L2.09458 10.0539C1.13904 11.1752 1.13905 12.8243 2.0946 13.9455L3.24336 15.2936C3.37983 15.4538 3.46232 15.6529 3.47906 15.8627L3.61997 17.6281C3.73716 19.0966 4.9033 20.2627 6.37184 20.3799L8.13729 20.5209C8.34705 20.5376 8.54615 20.6201 8.70631 20.7566L10.0543 21.9053C11.1756 22.8608 12.8248 22.8609 13.9461 21.9053L15.2941 20.7566C15.4542 20.6201 15.6533 20.5376 15.8631 20.5208L17.6286 20.3799C19.0971 20.2628 20.2632 19.0967 20.3805 17.6281L20.5213 15.8627C20.538 15.6529 20.6206 15.4537 20.757 15.2935L21.9058 13.9456C22.8614 12.8243 22.8614 11.1751 21.9058 10.0539L20.757 8.70585C20.6205 8.54568 20.5381 8.34654 20.5214 8.13679L20.3805 6.37131C20.2633 4.9028 19.0971 3.73663 17.6286 3.61945L15.8631 3.47856C15.6533 3.46182 15.4542 3.37935 15.2941 3.24286L13.9461 2.09411ZM14.8284 7.75718L16.2426 9.1714L9.17151 16.2425L7.7573 14.8282L14.8284 7.75718ZM10.2322 10.232C9.64638 10.8178 8.69664 10.8178 8.11085 10.232C7.52506 9.6463 7.52506 8.69652 8.11085 8.11073C8.69664 7.52494 9.64638 7.52494 10.2322 8.11073C10.818 8.69652 10.818 9.6463 10.2322 10.232ZM13.7677 15.8889C13.1819 15.3031 13.1819 14.3534 13.7677 13.7676C14.3535 13.1818 15.3032 13.1818 15.889 13.7676C16.4748 14.3534 16.4748 15.3031 15.889 15.8889C15.3032 16.4747 14.3535 16.4747 13.7677 15.8889Z">
                                </path>
                            </svg>
                            <p class="text-pink-500 text-sm font-semibold">Tambah Promo atau Voucher</p>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </div>
                    <div class="px-5 pb-7 bg-white">
                        <div v-if="showDetail" class="bg-white">
                            <div class="flex justify-between pt-5">
                                <p class="text-sm">Subtotal</p>
                                <span class="text-sm">Rp {{ formatRupiah(counter.totalHargaGlobal) }}</span>
                            </div>
                            <hr class="border border-dashed border-gray-200 mt-4">
                            <div class="flex justify-between mt-4">
                                <p class="text-sm">Pembulatan</p>
                                <span class="text-sm">Rp {{ formatRupiah(counter.pembulatan) }}</span>
                            </div>
                            <hr class="border border-dashed border-gray-200 mt-4">
                            <div class="flex justify-between mt-4">
                                <p class="text-sm">PB1</p>
                                <span class="text-sm">Rp {{ formatRupiah(counter.pajakPB1) }}</span>
                            </div>
                        </div>
                        <div class="pt-7">
                            <div class="flex justify-between items-center">
                                <div class="flex sapce-y-2 flex-col flex-1 justify-between">
                                    <div class="flex gap-2 items-center">
                                        <p class="text-sm">Total Pembayaran</p>
                                        <svg @click="openDetail()" v-if="showDetail" xmlns="http://www.w3.org/2000/svg"
                                            fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
                                            class="size-4 cursor-pointer">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                                        </svg>
                                        <svg @click="openDetail()" v-else xmlns="http://www.w3.org/2000/svg" fill="none"
                                            viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
                                            class="size-4 cursor-pointer">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </div>
                                    <h1 class="text-2xl font-bold">Rp {{ formatRupiah(counter.totalPembayaranGlobal) }}
                                    </h1>
                                </div>

                                <button @click="proceedPayment" :disabled="!isActive" :class="[
                                    'py-3 px-5 rounded-lg items-center justify-center flex flex-1 font-semibold text-white',
                                    isActive ? 'bg-pink-400 hover:bg-pink-700' : 'bg-gray-300'
                                ]">
                                    Bayar
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="openAcc" class="w-full flex items-end justify-center fixed z-100 inset-0 bottom-0 bg-black/50">
                <div class="w-full max-w-lg items-center bg-white rounded-xl shadow-2xl">
                    <div class="flex flex-col items-center justify-center space-y-5 px-5 mt-5">
                        <img class="w-50 object-cover h-auto" src="../assets/img/setujuBayar.png" alt="">
                        <p class="text-sm font-bold">Proses pembayaran sekarang?</p>
                        <p class="text-sm">Pesanmu tidak bisa di batalkan setelah pembayaran di lakukan</p>
                        <div class="flex gap-4 items-center w-full pb-5">
                            <div @click="falseAcc()"
                                class=" flex flex-1/2 items-center justify-center py-3 border border-pink-500 hover:bg-gray-100 rounded-lg cursor-pointer">
                                <h1 class="text-sm text-pink-500">Cek Lagi</h1>
                            </div>
                            <div @click="startTime()"
                                class=" flex flex-1/2 items-center justify-center py-3 bg-pink-500 hover:bg-pink-800 rounded-lg cursor-pointer">
                                <h1 class="text-sm font-bold text-white ">Bayar Sekarang</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- pembayaran qris -->
            <div v-if="openQrispay" class="w-full z-100 bg-white fixed inset-0 flex justify-center min-h-screen">
                <div class="w-full border border-gray-200 max-w-lg overflow-y-auto">
                    <div class="px-5 py-4 flex shadow-lg items-center">
                        <svg @click="closeQris()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            stroke-width="2" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                        </svg>
                        <div class="flex-1 flex items-center justify-center">
                            <p class="font-bold">QRIS</p>
                        </div>
                    </div>
                    <div class="mt-5 px-5 flex flex-col items-center justify-center">
                        <h1 class="text-lg mt-2 font-bold text-center">Selesaikan pembayaran dalam waktu</h1>
                        <p class="text-3xl font-bold text-center mt-4">{{ formatTime }}</p>
                        <img class="w-80 object-cover mt-5 h-auto" src="../assets/img/qrisPayment.png" alt="">
                        <p class="text-lg font-light">Total Pembayaran</p>
                        <h1 class="text-xl font-bold">Rp {{ formatRupiah(counter.totalPembayaranGlobal) }}</h1>
                        <div class="w-full flex justify-between gap-2 mt-5">
                            <div
                                class="flex flex-1 items-center justify-center rounded-xl bg-pink-500 cursor-pointer py-3">
                                <p class="text-white">Cek Status Pembayaran</p>
                            </div>
                            <div
                                class="flex items-center justify-center h-auto border-pink-500 border-2 rounded-xl py-3 px-5 shadow-lg cursor-pointer hover:bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="size-6 text-pink-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <hr class="border-5 border-gray-100 mt-5">
                    <div class="mt-5 px-5 pb-40">
                        <h1 class="font-bold mt-8 text-lg">Cara Pembayaran:</h1>
                        <div class="flex items-center justify-between">
                            <div
                            @click="deviceReal()"
                                :class="['flex flex-1 items-center justify-between px-3  border-r-1 border-gray-200 cursor-pointer font-semibold', deviceSama ? 'text-black': 'text-gray-300']">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" :class="['size-8', deviceSama ? 'text-red-500':'text-gray-300']">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                                </svg>
                                <p class="text-center">Bayar dengan ponsel yang sama</p>
                            </div>
                            <div @click="deviceFake()" 
                            :class="['flex flex-1 items-center justify-between px-3 py-3 cursor-pointer font-semibold', deviceBeda ? 'text-black' : 'text-gray-300']">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" :class="['size-8', deviceBeda ? 'text-red-500' : 'text-gray-300']">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                                </svg>
                                <p class="text-center">Bayar dengan ponsel yang sama</p>
                            </div>
                        </div>
                        <div class="px-3">
                            <div v-if="deviceSama" class="flex items-center gap-1">
                                <img class="w-8 h-auto object-cover" src="../assets/img/tutorUnduh.png" alt="">
                                <div class="flex flex-wrap items-center">
                                    <div class="flex items-center flex-shrink-0">
                                        <p class="text-sm">1. <span class="font-bold">Klik</span></p>
                                        <div
                                            class="p-1 flex items-center justify-center border border-pink-500 ml-1 mr-1 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="2.5" stroke="currentColor" class="w-2 h-2 text-pink-500">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                            </svg>
                                        </div>
                                        <p class="min-w-0 text-sm">untuk menyimpan gambar / screenshot kode QRIS</p>
                                    </div>
                                </div>
                            </div>
                            <div v-if="deviceBeda" class="flex items-center gap-1">
                                <img class="w-8 h-auto object-cover" src="../assets/img/tutorUnduh.png" alt="">
                                <div class="flex flex-wrap items-center">
                                    <div class="flex items-center flex-shrink-0">
                                        <p class="text-sm">Buka pembayaran QRIS <span class="font-bold">di m-banking</span></p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useCounterStore } from '@/stores/counter'
import Swal from 'sweetalert2'

const counter = useCounterStore()

const isActive = ref(false)
const qrisPayment = ref(false)
const kasirPayment = ref(false)
const showDetail = ref(false)
const openAcc = ref(false)
const openQrispay = ref(false)
const totaltime = ref(0)
const intervaled = ref(null)
const deviceSama = ref(true)
const deviceBeda = ref(false)

const formatTime = computed(() => {
    const menit = Math.floor(totaltime.value / 60)
    const second = totaltime.value % 60
    return `${String(menit).padStart(2, '0')}:${String(second).padStart(2, '0')}`
})

// const startTime = () => {
//     const total = 10 * 60;
//     const startTimestamp = Date.now();

//     totaltime.value = total;
//     openQrispay.value = true;

//     localStorage.setItem("totaltime", total.toString());
//     localStorage.setItem("startTimestamp", startTimestamp.toString());
//     localStorage.setItem("openQrispay", 'true');

//     if (intervaled.value) clearInterval(intervaled.value);

//     intervaled.value = setInterval(() => {
//         if (totaltime.value > 0) {
//             totaltime.value--;
//         } else {
//             clearInterval(intervaled.value);
//             openQrispay.value = false;
//             localStorage.removeItem("totaltime");
//             localStorage.removeItem("startTimestamp");
//             localStorage.removeItem("openQrispay");
//         }
//     }, 1000);
// };

const startTime = () => {
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Maaf fitur belum tersedia!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
}

watch(totaltime, (newVal) => {
    localStorage.setItem("totaltime", newVal.toString())
})

watch(openQrispay, (newVal) => {
    localStorage.setItem("openQrispay", newVal ? 'true' : 'false')
})

const closeQris = () => {
    openQrispay.value = false
    if (intervaled.value) clearInterval(intervaled.value)
}

const openKasir = () => {
    kasirPayment.value = true;
    qrisPayment.value = false;
    isActive.value = true;
    saveState();
};


const openQris = () => {
    qrisPayment.value = true;
    kasirPayment.value = false;
    isActive.value = false
    saveState();
};

const saveState = () => {
    localStorage.setItem("kasirPayment", kasirPayment.value);
    localStorage.setItem("qrisPayment", qrisPayment.value);
};

const toggleActive = () => {
    isActive.value = !isActive.value;
};

const proceedPayment = () => {
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Maaf fitur belum tersedia!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
};

function formatRupiah(angka) {
    if (!angka && angka !== 0) return
    const number = Number(angka)
    if (isNaN(number)) return
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function openDetail() {
    showDetail.value = !showDetail.value
}

function falseAcc() {
    openAcc.value = false
}

function deviceReal() {
    deviceSama.value = true
    deviceBeda.value = false
}

function deviceFake() {
    deviceSama.value = false
    deviceBeda.value = true
}

onMounted(() => {
    kasirPayment.value = localStorage.getItem("kasirPayment") === "true";
    qrisPayment.value = localStorage.getItem("qrisPayment") === "true";
});


onMounted(() => {
    kasirPayment.value = localStorage.getItem("kasirPayment") === "true";
    qrisPayment.value = localStorage.getItem("qrisPayment") === "true";

    const savedTime = parseInt(localStorage.getItem("totaltime"));
    const savedStart = parseInt(localStorage.getItem("startTimestamp"));
    const wasOpen = localStorage.getItem("openQrispay") === "true";

    if (wasOpen && savedTime > 0 && savedStart > 0) {
        const elapsed = Math.floor((Date.now() - savedStart) / 1000);
        const remaining = savedTime - elapsed;

        if (remaining > 0) {
            totaltime.value = remaining;
            openQrispay.value = true;

            if (intervaled.value) clearInterval(intervaled.value);
            intervaled.value = setInterval(() => {
                if (totaltime.value > 0) {
                    totaltime.value--;
                } else {
                    clearInterval(intervaled.value);
                    openQrispay.value = false;
                    localStorage.removeItem("totaltime");
                    localStorage.removeItem("startTimestamp");
                    localStorage.removeItem("openQrispay");
                }
            }, 1000);
        } else {
            openQrispay.value = false;
            localStorage.removeItem("totaltime");
            localStorage.removeItem("startTimestamp");
            localStorage.removeItem("openQrispay");
        }
    }
});
</script>