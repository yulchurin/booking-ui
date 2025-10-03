<script setup>

import {ref} from 'vue';

const props = defineProps({
  imageUrl: {
    type: [String, null],
    required: true,
    default: () => null
  },
});

</script>


<template>
  <div class="ava-rounded">
    <img :src="imageUrl" alt="">
  </div>
</template>

<style>
.ava-rounded { width:65px; height: 65px; border-radius: 50%; overflow: hidden;margin: auto; }
.ava-rounded img {height: 65px; width: 65px;}
</style>
