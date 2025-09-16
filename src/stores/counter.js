import { ref, computed, reactive, callWithAsyncErrorHandling } from 'vue'
import { defineStore } from 'pinia'
import { watch } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const card = ref([])

  const masukPop = reactive({
    item: null,
    quantity: 1
  })

  const save = localStorage.getItem('card')
  if (save) {
    card.value = JSON.parse(save)
  }

  const totalHargaGlobal = computed(() => {
    return card.value.reduce((total, item) => {
      return total + item.harga * item.quantity
    }, 0)
  })

  const totalItemGlobal = computed(() => {
  return card.value.reduce((total, item) => {
    return total + item.quantity
  }, 0)
})


  const totalHargaPop = computed(() => {
    if (!masukPop.item) return 0
    return masukPop.item.harga * masukPop.quantity
  })

  const totalItemOrderGlobal = computed(() => {
  return card.value.length
})


  watch(card, (newVal) => {
    localStorage.setItem('card', JSON.stringify(newVal))
  }, { deep: true})

  function tambah() {
    if (masukPop.item) masukPop.quantity++
  }

  function kurang() {
    if (masukPop.item && masukPop.quantity > 1) {
      masukPop.quantity--
    }
  }

  function addData(produk) {
    masukPop.item = produk
    masukPop.quantity = 1
  }

  function tambahPesananBaru(itemUtama, kategoriPilihan) {
  const pilihanDetail = kategoriPilihan.map(kat => ({
    kategori: kat.nama,
    dipilih: kat.terpilih.map(o => o.nama)
  }))

  const pesananBaru = {
    nama: itemUtama.nama,
    harga: itemUtama.harga,
    img: itemUtama.img,
    quantity: 1,
    pilihan: pilihanDetail
  }

  card.value.push(pesananBaru)
}

function toggleTambahPesanan(produk) {
  const index = card.value.findIndex(i => i.nama === produk.nama)

  if (index === -1) {
    card.value.push({
      nama: produk.nama,
      harga: produk.price, 
      img: produk.img,
      quantity: 1
    })
  }
}

function tambahJumlah(nama) {
  const item = card.value.find(i => i.nama === nama)
  if (item) item.quantity++
}

function kurangJumlah(nama) {
  const index = card.value.findIndex(i => i.nama === nama)
  if (index !== -1) {
    if (card.value[index].quantity > 1) {
      card.value[index].quantity--
    } else {
      card.value.splice(index, 1) 
    }
  }
}

function isItemInCart(nama) {
  return card.value.some(item => item.nama === nama)
}

// pajak 
const pajakPB1 = computed(() => {
  return Math.round(totalHargaGlobal.value * 0.1)
})

const totalSebelumPembulatan = computed(() => {
  return totalHargaGlobal.value + pajakPB1.value
})

const pembulatan = computed(() => {
  const dibulatkan = Math.ceil(totalSebelumPembulatan.value / 1000) * 1000
  return dibulatkan - totalSebelumPembulatan.value
})

const totalPembayaranGlobal = computed(() => {
  return totalSebelumPembulatan.value + pembulatan.value
})


  return {
    card,
    masukPop,
    totalHargaGlobal,
    totalHargaPop,
    totalItemGlobal,
    totalSebelumPembulatan,
    totalItemOrderGlobal,
    pembulatan,
    pajakPB1,
    totalPembayaranGlobal,
    tambah,
    kurang,
    addData,
    tambahPesananBaru,
    toggleTambahPesanan,
    tambahJumlah,
    kurangJumlah,
    isItemInCart
  }
})
