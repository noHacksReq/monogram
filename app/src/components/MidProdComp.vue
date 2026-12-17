<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown } from '@boxicons/vue';


</script>

<template>
  <section class="midProd" data-testid="midProd">
        <h1 class="midProdTitle"
        data-testid="midProdTitle"
        >create your own console</h1>
        <p class="midProdContent"
        data-testid="midProdContent">Add on to make it perfect</p>
  </section>

 
</template>

<style>

* {
   outline: 1px solid red; 
}

.midProd {
 width: 100%; 
 height: 20em;
 display: flex;
 flex-direction: column;
 margin: 5% 0;
 position: relative;
 text-align: center;
 text-overflow: ellipsis;
 background-image: url("https://picsum.photos/seed/picsum/1000/370");
 background-size: cover;
}



.midProdTitle {
  color: #1a2456;
  margin: 6% auto 0 auto;
}

.midProdContent {
  color: #1a2456;
}


</style>