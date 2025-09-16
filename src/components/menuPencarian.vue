<template>
  <div>
    <!-- cari content navbar -->
    <div class="fixed inset-0 z-50 bg-white flex items-center justify-center">
      <div class="relative w-lg max-h-screen border border-gray-100 bg-white flex flex-col">

        <div class="flex justify-between items-center bg-white py-6 shadow-xl px-5 gap-2 w-full z-10 sticky top-0">
          <a href="/">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3"
              stroke="currentColor" class="size-7 font-bold cursor-pointer">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
          </a>
          <div class="flex-1 gap-2 items-center justify-center flex w-full px-2 py-1 border border-pink-500 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4">
              <path fill-rule="evenodd"
                d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                clip-rule="evenodd" />
            </svg>
            <input class="w-full focus:outline-none placeholder:text-[15px]" type="text"
              placeholder="Apa yang kamu cari?" v-model="search">
          </div>
        </div>
        <!-- scrolx -->
        <div class="overflow-y-auto px-5 pb-40 min-h-screen">
          <h1 class="font-bold mt-6">Wajib Coba Minggu Ini</h1>
          <div v-for="(item, index) in filterData" :key="index">
            <div class="py-5 flex gap-5 cursor-pointer">
              <img class="w-18 h-18 rounded-xl" :src="item.img" alt="">
              <div class="flex flex-col justify-between h-18">
                <h1 class="font-bold">{{ item.nama }}</h1>
                <h1 class="text-sm font-semibold">Rp{{ formatRupiah(item.price) }}</h1>
              </div>
              <div class="flex justify-end items-end flex-1">
                <div v-if="!counter.isItemInCart(item.nama)"
                  @click="counter.card.push({ nama: item.nama, harga: item.price, img: item.img, quantity: 1 })"
                  class="border border-pink-500 py-0.5 px-5 flex items-center justify-center rounded-lg cursor-pointer hover:bg-gray-100">
                  <button class="text-sm font-medium text-pink-500 cursor-pointer">Tambah</button>
                </div>
                <div v-else class="flex items-center gap-5">
                  <div @click="counter.kurangJumlah(item.nama)" class="cursor-pointer">
                    <img class="w-7 h-7" src="../assets/img/kurang.png" alt="kurang">
                  </div>
                  <span class="text-md font-medium">
                    {{counter.card.find(i => i.nama === item.nama)?.quantity}}
                  </span>
                  <div @click="counter.tambahJumlah(item.nama)" class="cursor-pointer">
                    <img class="w-7 h-7" src="../assets/img/tambah.png" alt="tambah">
                  </div>
                </div>
              </div>
            </div>
            <hr class="border border-gray-200">
          </div>
        </div>

        <div v-if="counter.totalHargaGlobal > 0"
          class="w-full flex justify-center items-end z-50 fixed inset-0 pointer-events-none">
          <div class="px-5 w-full max-w-lg">
            <div @click="() => { console.log('Klik!'); $router.push('/order') }"
              class="flex overflow-hidden shadow-2xl rounded-xl mb-6 cursor-pointer pointer-events-auto">
              <div class="bg-white px-4 py-2 relative  items-center justify-center flex">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                  stroke="currentColor" class="size-7 text-pink-400">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <p
                  class="absolute -top-0.5 mt-2 right-3 text-xs text-center bg-pink-400 text-white w-4 h-4 flex items-center justify-center rounded-full">
                  {{ counter.totalItemGlobal }}
                </p>
              </div>
              <div class="flex flex-1 justify-between px-4 bg-pink-400 py-2 items-center">
                <div>
                  <p class="text-sm text-white">Total</p>
                  <span class="text-sm font-bold text-white">Rp {{ formatRupiah(counter.totalHargaGlobal) }}</span>
                </div>
                <div>
                  <h1 class="text-md font-bold text-white">CHECK OUT ({{ counter.totalItemGlobal }})</h1>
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
import { ref, onMounted, computed } from 'vue';
import img1 from '@/assets/img/gcoanlv1.png'
import mieGacoan from '@/assets/img/gcoanlv1.png'
import udangkeju from '@/assets/img/udangkeju.png'
import mineral from '@/assets/img/mineral.png'
import lumpiaUdang from '@/assets/img/lumpia.png'
import siomay from '@/assets/img/simoay.png'
import lemonTea from '@/assets/img/lemonTea.png'
import { useCounterStore } from '@/stores/counter';

const counter = useCounterStore()
const cariData = ref([])
const search = ref('')

const filterData = computed(() => {
  if (!search.value) return cariData.value
  return cariData.value.filter(item =>
    item.nama.toLowerCase().includes(search.value.toLowerCase())
  )
})

function nampungData() {
  cariData.value.push(
    { img: img1, nama: 'TEA - ICE', price: 4546, showCounter: false, count: 0 },
    { img: mieGacoan, nama: 'MIE GACOAN LV 1', price: 4546, showCounter: false, count: 0 },
    { img: udangkeju, nama: 'UDANG KEJU', price: 4546, showCounter: false, count: 0 },
    { img: mieGacoan, nama: 'MIE GACOAN LV 2', price: 4546, showCounter: false, count: 0 },
    { img: mieGacoan, nama: 'MIE GACOAN LV 0', price: 4546, showCounter: false, count: 0 },
    { img: lumpiaUdang, nama: 'LUMPIA UDANG', price: 4546, showCounter: false, count: 0 },
    { img: siomay, nama: 'SIOMAY', price: 4546, showCounter: false, count: 0 },
    { img: mineral, nama: 'AIR MINERAL', price: 4546, showCounter: false, count: 0 },
    { img: lemonTea, nama: 'LEMON TEA', price: 4546, showCounter: false, count: 0 }
  )
}

function formatRupiah(angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

onMounted(() => {
  nampungData()
})
</script>
