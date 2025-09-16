<template>
    <div>
        <div class="w-full flex justify-center items-center min-h-screen">
            <div class="w-full max-w-lg mx-auto sm:border-2 overflow-hidden border-gray-100 h-screen">
                <div class="px-5 w-full max-w-lg bg-white flex items-center justify-center py-5 shadow-lg fixed">
                    <svg @click="$router.push('/')" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                        stroke-width="2" stroke="currentColor" class="size-6 cursor-pointer">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>

                    <div class="flex flex-1 justify-center">
                        <p class="text-md font-semibold">Pesanan</p>
                    </div>
                </div>
                <div class="px-5 overflow-x-auto mt-15 h-full">
                    <div
                        class="w-full flex justify-between px-3 py-2 mt-6 border border-pink-500 bg-pink-100 rounded-lg">
                        <p class="text-xs font-light">Tipe Pemesanan</p>
                        <div class="flex items-center gap-1">
                            <p class="text-xs font-bold">Makan di tempat</p>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                stroke="currentColor" class="size-4">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </div>
                    </div>
                    <div class="mt-8">
                        <h1 class="font-bold">Menu Terkait</h1>
                        <div class="flex overflow-x-auto hide-scroll pb-5 gap-4">
                            <div v-for="(item, index) in rrayRecom" :key="index"
                                class="p-2 flex min-w-[240px] bg-white rounded-lg shadow-lg gap-1.5 cursor-pointer">
                                <img class="w-15 h-15 object-cover rounded-lg" :src="item.img" alt="">
                                <div class="flex justify-between flex-col py-1">
                                    <p class="text-xs ">{{ item.nama }}</p>
                                    <p class="text-xs font-light">Rp{{ item.harga }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5">
                        <div class="flex justify-between items-center border-b-1 pb-4 border-b-gray-200">
                            <h1 class="text-md font-semibold">Item yang dipesan ({{ counterOrder.totalItemOrderGlobal
                                }})
                            </h1>
                            <div @click="$router.push('/')"
                                class="flex justify-center items-center py-1.5 px-2 border border-pink-500 hover:bg-gray-100 cursor-pointer rounded-lg">
                                <p class="text-xs text-pink-500 font-semibold">+ Tambah Pesanan</p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-3">
                        <div class="flex flex-wrap">
                            <div v-for="(item, index) in counterOrder.card" :key="index"
                                class="flex w-full justify-between items-center border-b border-b-gray-200 pb-4 pt-4 ">
                                <div class="flex justify-between w-full">
                                    <div class="flex flex-col justify-between gap-3">
                                        <h1 class="text-sm font-bold">{{ item.nama }}</h1>
                                        <div class="flex gap-3 items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="1.5" stroke="currentColor" class="size-4 text-gray-500">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                                            </svg>
                                            <p class="text-sm font-light text-gray-500 italic">Belum menambah catatan
                                            </p>
                                        </div>
                                        <h1 class="text-sm font-medium">Rp{{ formatRupiah(item.harga * item.quantity) }}
                                        </h1>
                                    </div>
                                    <div class="flex flex-col justify-between flex-1 items-end">
                                        <div @click="Nofitur"
                                            class="flex  border border-gray-300 gap-2 rounded-md items-center justify-center py-1 px-1 w-auto cursor-pointer">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                stroke-width="1.5" stroke="currentColor" class="size-3">
                                                <path stroke-linecap="round" stroke-linejoin="round"
                                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                            </svg>
                                            <p class="text-xs font-semibold">Ubah</p>
                                        </div>
                                        <div class="flex items-center gap-5 w-auto">
                                            <button @click="kurangiItem(index)" class="cursor-pointer">
                                                <img class="w-5 h-5 object-cover" src="../assets/img/kurang.png" alt="">
                                            </button>
                                            <span>{{ item.quantity }}</span>
                                            <button @click="tambahItem(index)" class="cursor-pointer">
                                                <img class="w-5 h-5 object-cover" src="../assets/img/tambah.png" alt="">
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5 pb-50">
                        <div class="flex items-center gap-2 px-3 border-l-3 border-l-pink-500 py-0.5 ">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                            <p class="text-sm font-light italic text-gray-500">Tambahkan catatan lainnya</p>
                        </div>
                        <div class="border rounded-2xl border-gray-300 py-4 px-4 w-full mt-6">
                            <h1 class="text-md font-bold text-center">Rincian Pembayaran</h1>
                            <div class="flex items-center justify-between mt-2 ">
                                <h1 class="text-sm font-semibold">Subtotal <span class="text-ms text-gray-300">({{
                                    counterOrder.totalItemGlobal }} menu)</span></h1>
                                <p class="text-sm font-semibold">Rp{{ formatRupiah(counterOrder.totalHargaGlobal) }}</p>
                            </div>
                            <hr class="border border-dashed border-gray-200 mt-4">
                            <div class="flex items-center justify-between mt-4 ">
                                <h1 class="text-sm font-semibold">Pembulatan</h1>
                                <p class="text-sm font-semibold">Rp{{ formatRupiah(counterOrder.pembulatan) }}</p>
                            </div>
                            <hr class="border border-dashed border-gray-200 mt-4">
                            <div @click="showBiaya()" class="flex items-center justify-between mt-4 cursor-pointer">
                                <div class="flex items-center gap-2">
                                    <h1 class="text-sm font-semibold">Biaya lainnya</h1>
                                    <svg v-if="showDetailBiaya" xmlns="http://www.w3.org/2000/svg" fill="none"
                                        viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="size-4">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                                    </svg>
                                    <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="3" stroke="currentColor" class="size-4 mt-0.5">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </div>
                                <p class="text-sm font-semibold">Rp{{ formatRupiah(counterOrder.pajakPB1) }}</p>
                            </div>
                            <hr class="border border-dashed border-gray-200 mt-4">

                            <div v-if="showDetailBiaya" class="mt-4 ">
                                <div class="flex items-center justify-between ">
                                    <h1 class="text-sm font-semibold text-gray-300">PB1</h1>
                                    <p class="text-sm font-semibold text-gray-300">Rp{{
                                        formatRupiah(counterOrder.pajakPB1) }}</p>
                                </div>
                                <hr class="border border-gray-200 border-dashed mt-4">
                            </div>
                            <div class="flex items-center justify-between mt-4 ">
                                <h1 class="text-sm font-semibold">Total</h1>
                                <p class="text-sm font-bold text-pink-500">Rp{{
                                    formatRupiah(counterOrder.totalPembayaranGlobal) }}</p>
                            </div>

                        </div>
                    </div>
                    <div class="w-full max-w-lg mx-auto relative">
                        <div
                            class="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-3xl rounded-t-2xl px-5 py-4 flex justify-between items-center w-full max-w-lg mx-auto translate-y-[-1px]">
                            <div>
                                <p class="text-sm text-gray-500">Total Pembayaran</p>
                                <h1 class="text-xl font-bold text-gray-900">Rp{{
                                    formatRupiah(counterOrder.totalPembayaranGlobal) }}</h1>
                            </div>
                            <button 
                            @click="$router.push('/pembayaran')"
                                class="bg-pink-500 hover:bg-pink-700 cursor-pointer text-white font-semibold text-sm px-5 py-3 rounded-lg shadow transition duration-200">
                                Lanjut Pembayaran
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter';
import { onMounted, ref } from 'vue';
import Swal from 'sweetalert2';

import esgobak from '../assets/img/esgobak.png'
import gacoanlv1 from '../assets/img/gcoanlv1.png'
import udangkeju from '../assets/img/udangkeju.png'
import udangrambutan from '../assets/img/udangrambutan.png'

const counterOrder = useCounterStore()
const rrayRecom = ref([])
const showDetailBiaya = ref(false)

const Nofitur = () => {
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Maaf fitur belum tersedia!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
}

function dataRecom() {
    rrayRecom.value.push(
        { id: 1, harga: 10000, img: gacoanlv1, nama: 'MIE GACOAN LEVEL 1' },
        { id: 2, harga: 9500, img: udangkeju, nama: 'UDANG KEJU' },
        { id: 3, harga: 9500, img: udangrambutan, nama: 'UDANG RAMBUTAN' },
        { id: 4, harga: 9500, img: esgobak, nama: 'ES GOBAK SODOR' },
    )
}

function formatRupiah(angka) {
    if (!angka && angka !== 0) return
    const number = Number(angka)
    if (isNaN(number)) return
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function tambahItem(index) {
    const item = counterOrder.card[index]
    const updated = { ...item, quantity: item.quantity + 1 }
    counterOrder.card.splice(index, 1, updated)
}

function kurangiItem(index) {
    const item = counterOrder.card[index]
    if (item.quantity > 1) {
        const updated = { ...item, quantity: item.quantity - 1 }
        counterOrder.card.splice(index, 1, updated)
    } else {
        counterOrder.card.splice(index, 1)
    }
}

function showBiaya() {
    showDetailBiaya.value = !showDetailBiaya.value
}

onMounted(() => {
    dataRecom()
})
</script>