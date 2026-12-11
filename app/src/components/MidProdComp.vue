<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown } from '@boxicons/vue';


</script>

<template>
  <section class="midProd">
    <img class="midProdImg" src="https://picsum.photos/seed/picsum/1000/370" alt="midImgAltText"/>
        <h1>mid product</h1>
  </section>

 
</template>

<style>

* {
   outline: 1px solid red; 
}

.midProd {
 width: 100%; 
 position: relative;
}

.midProdImg {
  width: inherit;
}


</style>