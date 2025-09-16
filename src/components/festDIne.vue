<template>
    <div class="pt-7">
        <div class="py-2 flex justify-center items-center gap-2">
            <h1 class="font-normal">PAKET</h1>
            <div class="border-gray-200 border flex-1"></div>
        </div>
        <div>
            <h1 class="font-bold">FEST DINE IN</h1>
            <div class="flex flex-wrap gap-4 mt-3">
                <div v-for="(item, index) in dataCombat" :key="index" class="flex-1/3 rounded-xl flex flex-col px-3 py-3 shadow-md">
                    <img class="w-full h-full object-cover" :src="item.img" alt="">
                    <h1 class="font-bold mt-2 text-sm">{{ item.tipe }}</h1>
                    <p class="text-sm mt-5 font-semibold">Rp{{ formatRupiah(item.harga) }}</p>
                    <div class="w-full border border-pink-500 rounded-md py-0.5 mt-2 cursor-pointer flex justify-center items-center">
                        <button class="text-sm text-pink-500 text-center">Tambah</button>
                    </div>
                </div>
                <div v-for="(item, index) in dataCobat" :key="index" class="flex-1/3 rounded-xl flex flex-col px-3 py-3 shadow-md">
                    <img class="w-full h-full object-cover" :src="item.imgHabis" alt="">
                    <h1 class="font-bold mt-2 text-sm">{{ item.tipe }}</h1>
                    <p class="text-xs font-semibold text-center text-orange-700 mt-7 pb-2">Stock Habis</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import paketFest from '../assets/img/paketFest.png'
import festHabis from '../assets/img/festHabis.png'
// import { isTeleport } from '@vue/test-utils/dist/vnodeTransformers/util';

const dataCombat = ref([])
const dataCobat = ref([])

function cardCombatNP() {
    dataCombat.value.push({id:1, img:paketFest, tipe: 'PAKET FEST A - NP ', harga: 48000})
    dataCombat.value.push({id:2, img:paketFest, tipe: 'PAKET FEST B - NP', harga: 48000})
    dataCobat.value.push({id:3, imgHabis:festHabis, tipe: 'PAKET FEST A - JS',})
    dataCobat.value.push({id:4, imgHabis:festHabis, tipe: 'PAKET FEST B - JS',})
}

// format price
function formatRupiah(angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

onMounted(() => {
    cardCombatNP()
})
</script>