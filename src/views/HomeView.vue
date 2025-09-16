<template>
  <div class="flex justify-center items-center min-h-screen">
    <div class="w-full max-w-lg mx-auto border-gray-100 border bg-gray-100">

      <!-- navbar -->
      <div
        class="w-full max-w-lg mx-auto py-2 px-3 flex justify-between items-center bg-white fixed z-50 top-0 left-1/2 transform -translate-x-1/2">
        <div class="px-2 py-1.5 bg-blue-900 flex items-center justify-center rounded-3xl">
          <img class="w-auto h-8 object-cover" src="../assets/img/logoGacoan.png" alt="">
        </div>
        <div class="flex gap-3">
          <a href="/pencarian"
            class="p-2.5 hover:white cursor-pointer bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5">
              <path fill-rule="evenodd"
                d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                clip-rule="evenodd" />
                
            </svg>
          </a>
          <div @click="openMenu()"
            class="p-2.5 hover:white cursor-pointer bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5">
              <path fill-rule="evenodd"
                d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
                clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      <!-- navbar end -->

      <!-- menu hamburger  -->
      <div v-if="menuHambur" class="fixed h-screen inset-0 z-100 flex items-center justify-center" data-aos="fade-left" >
        <div class="relative h-screen w-full max-w-lg mx-auto flex flex-col">
          <div class="flex w-full h-screen justify-end">
            <div class="flex flex-col w-full max-w-xs sm:max-w-sm bg-gray-50 rounded-l-2xl px-4 sm:px-5 py-5">
              <svg @click="closeMenu()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="1.5" stroke="currentColor" class="size-6 left-0 cursor-pointer">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
              <div class="flex-1 flex flex-col items-center w-full">
                <div class="flex flex-col items-center justify-center space-y-5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-20">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                  <h1 class="text-sm font-bold text-center">Masuk sebagai tamu</h1>
                  <div @click="Login"
                    class="flex items-center justify-center px-6 sm:px-10 py-1.5 rounded-lg bg-orange-400 cursor-pointer">
                    <button class="text-sm font-bold text-white cursor-pointer">Masuk</button>
                  </div>
                </div>
                <div @click="Login"
                  class="flex cursor-pointer py-3 rounded-lg shadow w-full mt-5 text-center items-center px-3 sm:px-5 gap-3 border-gray-200 bg-white border">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6 text-gray-500 flex-shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M9 16.5v.75m3-3v3M15 12v5.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c0 .621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                  <p class="text-xs sm:text-sm">Riwayat Pencarian</p>
                </div>
                <div @click="openBahasa()"
                  class="flex cursor-pointer py-3 rounded-lg shadow w-full mt-5 text-center items-center justify-between px-3 sm:px-5 gap-3 border-gray-200 bg-white border">
                  <div class="flex gap-3 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                      stroke="currentColor" class="size-6 text-gray-500 flex-shrink-0">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                    <p class="text-xs sm:text-sm">Bahasa</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6 flex-shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </div>
                <div @click="Login"
                  class="flex cursor-pointer py-3 rounded-lg shadow w-full mt-5 text-center items-center px-3 sm:px-5 gap-3 border-gray-200 bg-white border">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="size-6 text-gray-500 flex-shrink-0">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M12 9v3.75m0-10.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.25-8.25-3.286Zm0 13.036h.008v.008H12v-.008Z" />
                  </svg>
                  <p class="text-xs sm:text-sm">Kebijakan Privasi</p>
                </div>
              </div>
              <div class="flex w-full justify-center">
                <p class="text-xs sm:text-sm">Powered By @FhrullDev</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- menu hambur end -->

      <!-- bahasa hamburger -->
      <div v-if="menuBahasa" class="fixed h-screen inset-0 z-100 items-center justify-center flex transition-all duration-300" data-aos="fade-up">
        <div class="relative h-screen w-full max-w-lg mx-auto flex flex-col">
          <div class="flex w-full h-screen items-end">
            <div class="flex flex-col h-50 w-full bg-gray-50 rounded-t-2xl px-4 sm:px-5 py-5">
              <div class="flex justify-between items-center">
                <h1 class="text-xl font-bold">Language</h1>
                <svg @click="closeBahasa()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  stroke-width="1.5" stroke="currentColor" class="size-6 cursor-pointer">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </div>

              <!-- cont bhsa -->
              <div class="flex-1 mt-4">
                <div class="space-y-3">
                  <div class="flex items-center justify-between py-2 cursor-pointer hover:bg-gray-100 px-2 rounded">
                    <div class="fles justify-center items-center">
                      <span>🇮🇩</span>
                      <span class="text-sm ml-3">Bahasa Indonesia</span>
                    </div>
                    <div class="w-4 h-4 rounded-full bg-orange-400"></div>
                  </div>
                  <hr class="border border-gray-200">
                  <div @click="ErrEnglis" class="flex items-center justify-between py-2 cursor-pointer hover:bg-gray-100 px-2 rounded">
                    <div class="fles justify-center items-center">
                      <span>🇬🇧</span>
                      <span class="text-sm ml-3">English</span>
                    </div>
                    <div class="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- bahasa hamburger end -->

      <!-- content loksi -->
      <div class="h-full w-full mt-20 px-3 sm:px-4 lg:px-5">
        <div class="w-full">
          <div
            class="px-3 py-3 rounded-xl border-gray-200 border bg-white flex items-center justify-between w-full mt-5 shadow-lg cursor-pointer">
            <div class="flex flex-col space-y-2.5 flex-1 min-w-0">
              <h1 class="font-bold text-sm sm:text-md truncate">Mie Gacoan - Copy</h1>
              <p class="font-thin text-xs text-gray-600">Buka hari ini, 00:00 - 23:59</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
              class="size-4 font-light flex-shrink-0">
              <path fill-rule="evenodd"
                d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z"
                clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      <!-- content loksi end -->

      <!-- content sec -->
      <div class="bg-white w-full mt-5">
        <!-- akan mejadi navbar gantung -->
        <div>
          <div v-if="isSticky" class="h-14 w-full"></div>
          <div ref="stickyMenu" :class="isSticky
            ? 'transition-all duration-300 fixed top-[56px] z-40 bg-white w-full max-w-lg'
            : 'relative z-10 bg-white'"
            class="transition-all duration-300 px-3 sm:px-4 lg:px-5 flex gap-1 justify-center items-center">
            <div
              class="border-r-2 inline-flex gap-3 sm:gap-5 border-r-gray-200 items-center justify-center pr-3 sm:pr-5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                class="size-5 sm:size-6 text-pink-500 font-bold flex-shrink-0">
                <path fill-rule="evenodd"
                  d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
                  clip-rule="evenodd" />
              </svg>
              <h1 class="font-bold text-pink-500 text-sm sm:text-base">PAKET</h1>
            </div>

            <div class="flex-1 overflow-x-auto hide-scroll">
              <div class="flex gap-2 sm:gap-4 min-w-max">
                <div v-for="(item, index) in pointMenu" :key="index"
                  class="px-2 sm:px-4 py-2 hover:bg-gray-100 min-w-max cursor-pointer"
                  @click="scrollToSection(item.ref)">
                  <span class="text-xs sm:text-sm font-semibold whitespace-nowrap">{{ item.nama }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- akan mejadi navbar gantung end -->

        <!-- section card menu rekomndasi -->
        <div class="px-3 sm:px-4 lg:px-5 mt-5">
          <div class="bg-white">
            <h1 class="text-md font-bold">Menu Recomendation</h1>
            <div class="flex overflow-x-auto mt-5 pb-5 hide-scroll">
              <div class="flex gap-2">
                <div @click="openModalProduk(item)" v-for="(item, index) in rrayRecom" :key="index"
                  class="px-3 py-3 shadow w-50 h-75 rounded-xl cursor-pointer">
                  <img :src="item.img" alt="w-full h-full">
                  <p class="text-sm font-bold mt-2">{{ item.nama }}</p>
                  <p class="text-sm font-semibold mt-5">Rp{{ formatRupiah(item?.harga ?? 0) }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Modal -->
          <div v-if="showRekomModal" class="fixed inset-0 z-100 flex items-center justify-center">
            <div class="relative w-full max-w-lg h-screen bg-gray-50 border border-gray-300 flex flex-col">

              <div class="relative">
                <img :src="selectedItem.img" alt="" class="w-full h-80 object-cover" />
                <button @click="showRekomModal = false"
                  class="absolute top-2 right-2 p-2 rounded-full bg-gray-50/70 shadow-lg cursor-pointer flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div class="flex-1 overflow-y-auto rounded-t-2xl relative -mt-5">
                <div class="px-4 py-3 bg-gray-50">
                  <p class="text-lg font-medium">{{ selectedItem.nama }}</p>
                  <p class="text-md font-bold">Rp{{ formatRupiah(selectedItem?.harga ?? 0) }}</p>
                </div>

                <hr class="border border-gray-200">
                <div class="flex flex-col px-4 py-3 bg-gray-50">
                  <h1 class="font-bold text-md">Catatan</h1>
                  <p class="text-sm text-gray-500">Opsional</p>
                  <textarea
                    class="w-full mt-3 p-2 rounded-lg border border-gray-300 h-20 placeholder:text-sm focus:ring-0 focus:outline-none"
                    placeholder="Contoh: Sedikit gula" />
                </div>
              </div>

              <div class="px-4 py-4 bg-white shadow-[inset_0_6px_6px_-6px_rgba(0,0,0,0.3)] rounded-2xl">
                <div class="flex justify-between items-center w-full">
                  <p class="font-medium text-sm">Jumlah Pesanan</p>
                  <div class="flex items-center gap-5">
                    <div @click="counter.tambah()" class="cursor-pointer">
                      <img class="w-7 h-7" src="../assets/img/tambah.png" alt="tambah">
                    </div>
                    <span class="text-md font-medium">{{ counter.masukPop?.quantity ?? 1 }}</span>
                    <div @click="counter.kurang()" class="cursor-pointer">
                      <img class="w-7 h-7" src="../assets/img/kurang.png" alt="kurang">
                    </div>
                  </div>
                </div>

                <button @click="tambahPesanan()"
                  class="w-full py-3 mt-5 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-600 transition cursor-pointer">
                  Tambah Pesanan - Rp {{ formatRupiah(counter.totalHargaPop) }}
                </button>
              </div>
            </div>
          </div>
          <!-- Modal end -->

          <!-- <ComCard /> -->
        </div>
      </div>
      <!-- content sec end  -->

      <!-- content buat cari  -->
      <div ref="gacoanCombat" class="bg-white scroll-mt-20 w-full mt-1 px-3 sm:px-4 lg:px-5">
        <div>
          <div class="py-2 flex justify-center items-center gap-2">
            <h1 class="font-normal">PAKET</h1>
            <div class="border-gray-200 border flex-1"></div>
          </div>
          <div>
            <h1 class="font-bold">GACOAN COMBAT DINE IN</h1>
            <div class="flex flex-wrap gap-4 mt-3">
              <div @click="openModalProduk(item)" v-for="(item, index) in dataMenuUser" :key="index"
                class="flex-1/3 rounded-xl flex flex-col px-3 py-3 shadow-md cursor-pointer">
                <img class="w-full h-full object-cover" :src="item.img" alt="">
                <h1 class="font-bold mt-2 text-sm">{{ item.nama }}</h1>
                <p class="text-sm mt-5 font-semibold">Rp{{ formatRupiah(item.harga) }}</p>
                <div
                  class="w-full border border-pink-500 rounded-md py-0.5 mt-2 cursor-pointer flex justify-center items-center">
                  <button class="text-sm text-pink-500 text-center">Tambah</button>
                </div>
              </div>
              <!-- <div v-for="(item, index) in dataCobat" :key="index"
                class="flex-1/3 rounded-xl flex flex-col px-3 py-3 shadow-md">
                <img class="w-full h-full object-cover" :src="item.imgHabis" alt="">
                <h1 class="font-bold mt-2 text-sm">{{ item.tipe }}</h1>
                <p class="text-xs font-semibold text-center text-orange-700 mt-7 pb-2">Stock Habis</p>
              </div> -->
            </div>
          </div>
        </div>
      </div>
      <!-- modal  menu user untuk gcombat -->
      <div v-if="showMenuModal" class="fixed inset-0 z-100 flex items-center justify-center">
        <div class="relative w-full max-w-lg h-screen overflow-y-auto bg-gray-50 border border-gray-300 flex flex-col">

          <div class="relative">
            <img :src="selectedItem.img" alt="" class="w-full h-80 object-cover" />
            <button @click="showMenuModal = false"
              class="absolute top-2 right-2 p-2 rounded-full bg-gray-50/70 shadow-lg cursor-pointer flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="flex-1 rounded-t-2xl  relative -mt-10">
            <div class="px-4 py-3 bg-white space-y-1">
              <p class="text-lg font-light">{{ selectedItem.nama }}</p>
              <p class="text-md font-semibold">Rp{{ formatRupiah(selectedItem?.harga ?? 0) }}</p>
              <p class="text-xs text-gray-500">2 mie gacoan lv 1, 1 udang keju, 1 udang rambutan, 2 lemon-tea np</p>
            </div>
            <hr class="border-2 border-gray-100">
            <div v-for="(kategori, pindex) in kategoriPilihan" :key="pindex"
              class="px-4 py-3 bg-white border-b border-b-gray-300">
              <div class="flex justify-between items-center mb-5">
                <div>
                  <h1 class="font-bold text-md">{{ kategori.nama }}</h1>
                  <p class="text-xs text-gray-500">Harus di pilih max {{ kategori.max }}</p>
                </div>
                <div v-if="kategori.terpilih.length > 0">
                  <div class="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="5"
                      stroke="currentColor" class="w-3 h-3 text-white">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                </div>
              </div>

              <div v-for="(Opsi, oindex) in kategori.opsi" :key="oindex"
                class="flex justify-between items-center py-2 border-b last:border-b-0">
                <p class="text-sm">{{ Opsi.nama }}</p>
                <button @click="togglePilihan(pindex, Opsi)"
                  class="w-6 h-6 border border-pink-500 rounded-md flex items-center justify-center"
                  :class="{ 'bg-pink-500': kategori.terpilih.includes(Opsi) }">
                  <svg v-if="kategori.terpilih.includes(Opsi)" xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="size-5 text-white">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="flex flex-col px-4 py-3 bg-white">
              <h1 class="font-bold text-md">Catatan</h1>
              <p class="text-sm text-gray-500">Opsional</p>
              <textarea
                class="w-full mt-3 p-2 rounded-lg border border-gray-300 h-20 placeholder:text-sm focus:ring-0 focus:outline-none"
                placeholder="Contoh: Sedikit gula" />
            </div>

            <div class="px-4 py-3 bg-white sticky bottom-0">
              <button @click="tambahPesananCombat" :class="{
                'bg-pink-500 text-white': semuaKategoriTerisi,
                'bg-gray-300 text-gray-500': !semuaKategoriTerisi
              }" :disabled="!semuaKategoriTerisi" class="w-full mt-4 py-3 rounded-lg font-semibold cursor-pointer">
                Tambah Pesanan {{ formatRupiah(selectedItem?.harga ?? 0) }}
              </button>
            </div>
          </div>
        </div>
      </div>
      <!-- modal  menu user end-->

      <!-- content fest -->
      <!-- <div ref="paketFest" class="bg-white w-full px-3 sm:px-4 lg:px-5">
        <div>
          <festDine />
        </div>
      </div> -->
      <!-- content fest end -->


      <!-- content co -->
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
      <!-- content co end  -->

      <!-- Bagian Co Card -->

    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useCounterStore } from '@/stores/counter';
import Swal from 'sweetalert2';
// import gcoanCombat from '@/components/gcoanCombat.vue';
// import festDine from '@/components/festDIne.vue'
// img
import esgobak from '../assets/img/esgobak.png'
import gacoanlv1 from '../assets/img/gcoanlv1.png'
import udangkeju from '../assets/img/udangkeju.png'
import udangrambutan from '../assets/img/udangrambutan.png'
import gCombat from '../assets/img/gcoanCombat.png'

const counter = useCounterStore()

const kategoriPilihan = ref([
  {
    nama: 'MIE 1',
    max: 1,
    opsi: [{ nama: 'MIE HOMPIMPA LEVEL 1' }],
    terpilih: []
  },
  {
    nama: 'MIE 2',
    max: 1,
    opsi: [{ nama: 'MIE GACOAN LEVEL 1' }],
    terpilih: []
  },
  {
    nama: 'DIMSUM 1',
    max: 1,
    opsi: [{ nama: 'UDANG KEJU' }],
    terpilih: []
  },
  {
    nama: 'DIMSUM 2',
    max: 1,
    opsi: [{ nama: 'UDANG RAMBUTAN' }],
    terpilih: []
  },
  {
    nama: 'BAVERAGES 1',
    max: 1,
    opsi: [{ nama: 'LEMON TEA - ICE NP' }],
    terpilih: []
  },
])

const semuaKategoriTerisi = computed(() =>
  kategoriPilihan.value.every(kat => kat.terpilih.length >= kat.max)
)

function togglePilihan(pindex, opsi) {
  const kategori = kategoriPilihan.value[pindex]
  const sudahAda = kategori.terpilih.find(o => o.nama === opsi.nama)

  if (sudahAda) {
    kategori.terpilih = kategori.terpilih.filter(o => o.nama !== opsi.nama)
  } else if (kategori.terpilih.length < kategori.max) {
    kategori.terpilih.push(opsi)
  }
  console.log('Kategori sekarang:', JSON.stringify(kategoriPilihan.value))
  console.log('Semua kategori terisi?', semuaKategoriTerisi.value)
}

function tambahPesananCombat() {
  if (!semuaKategoriTerisi.value) return

  counter.tambahPesananBaru(selectedItem.value, kategoriPilihan.value)
  showMenuModal.value = false
}


const pointMenu = ref([])
const isSticky = ref(false)
const menuHambur = ref(false)
const stickyMenu = ref(null)
const menuBahasa = ref(false)
const dataMenuUser = ref([])
// --


// scrol menu
const gacoanCombat = ref(null)
const paketFest = ref(null)
const mieDineIn = ref(null)
const rrayRecom = ref([])
const showRekomModal = ref(false)
const showMenuModal = ref(false)
const selectedItem = ref(null)
// const count = ref(1)

const Login = () => {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Maaf fitur belum tersedia!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
}

const ErrEnglis = () => {
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Maaf fitur belum tersedia!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
menuBahasa.value = false
}

// array card rekomendasi
function dataRecom() {
  rrayRecom.value.push(
    { id: 1, harga: 10000, img: gacoanlv1, nama: 'MIE GACOAN LEVEL 1', tipe: 'rekomendasi' },
    { id: 2, harga: 9500, img: udangkeju, nama: 'UDANG KEJU', tipe: 'rekomendasi' },
    { id: 3, harga: 9500, img: udangrambutan, nama: 'UDANG RAMBUTAN', tipe: 'rekomendasi' },
    { id: 4, harga: 9500, img: esgobak, nama: 'ES GOBAK SODOR', tipe: 'rekomendasi' },
  )
}
// judul menu
function dataMenu() {
  pointMenu.value.push({ id: 1, nama: "GACOAN COMBAT DINE IN", ref: "gacoanCombat" })
  pointMenu.value.push({ id: 2, nama: "PAKET FEST DINE IN", ref: "paketFest" })
  pointMenu.value.push({ id: 3, nama: "MIE DINE IN" })
  pointMenu.value.push({ id: 4, nama: "DIMSUM DINE IN" })
  pointMenu.value.push({ id: 5, nama: "ES BUAH DINE IN" })
  pointMenu.value.push({ id: 6, nama: "BEVERAGES ICE DINE IN" })
  pointMenu.value.push({ id: 7, nama: "BEVERAGES HOT DINE IN" })
}

function dataMenuCard() {
  dataMenuUser.value.push(
    { id: 1, img: gCombat, nama: 'GACOAN COMBAT NP A', harga: 48000, tipe: 'menu' },
    { id: 2, img: gCombat, nama: 'GACOAN COMBAT NP B', harga: 48000, tipe: 'menu' },
    { id: 3, img: gCombat, nama: 'GACOAN COMBAT NP C', harga: 48000, tipe: 'menu' },
    { id: 4, img: gCombat, nama: 'GACOAN COMBAT NP D', harga: 48000, tipe: 'menu' },
    { id: 5, img: gCombat, nama: 'GACOAN COMBAT NP E', harga: 48000, tipe: 'menu' },
    { id: 6, img: gCombat, nama: 'GACOAN COMBAT NP F', harga: 48000, tipe: 'menu' },
  )
}

function openModalProduk(produk) {
  selectedItem.value = produk
  counter.addData(produk) 

  if (produk.tipe === 'menu') {
    showMenuModal.value = true
  } else if (produk.tipe === 'rekomendasi') {
    showRekomModal.value = true
  }
}
// menu rekomendation end

// fungsi CO
function tambahPesanan() {
  if (!counter.masukPop.item) return

  const produk = counter.masukPop.item
  const quantityBaru = counter.masukPop.quantity

  const index = counter.card.findIndex(item => item.id === produk.id)

  if (index !== -1) {
    counter.card[index].quantity += quantityBaru
  } else {
    counter.card.push({
      ...produk,
      quantity: quantityBaru
    })
  }

  counter.masukPop.item = null
  counter.masukPop.quantity = 1
  showRekomModal.value = false
}

function handleScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  isSticky.value = scrollTop >= 120
}

const scrollToSection = (refName) => {
  const sectionMap = {
    gacoanCombat,
    paketFest,
    mieDineIn
  }
  const section = sectionMap[refName]
  if (section?.value) {
    section.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function openMenu() {
  menuHambur.value = true
}
function closeMenu() {
  menuHambur.value = false
}
function openBahasa() {
  menuBahasa.value = true
  menuHambur.value = false
}
function closeBahasa() {
  menuBahasa.value = false
}



function formatRupiah(angka) {
  if (!angka && angka !== 0) return
  const number = Number(angka)
  if (isNaN(number)) return
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

onMounted(() => {
  dataRecom()
  dataMenu()
  window.addEventListener('scroll', handleScroll)
  dataMenuCard()
})
</script>