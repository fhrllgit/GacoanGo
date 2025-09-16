<template>
    <div>
        <div class="w-full h-screen flex">
            <div @click="counter.increment()" class="">
                <img src="../assets/img/tambah.png" alt="">
            </div>
            <span>{{ counter.count }}</span>
            <div @click="counter.kurang()" class="">
                <img src="../assets/img/kurang.png" alt="">
            </div>
        </div>
    </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter';

const counter = useCounterStore()
</script>
