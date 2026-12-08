<script setup lang="ts">
import { ref } from 'vue'


</script>

<template>
  <section class="navbar"
  data-testid="header">
    <a id="monogram" href="https://www.frontendpractice.com/projects/monogram" target="_blank"
    data-testid="monogramLink">Monogram</a>
    <ul class="navbar-list"
    data-testid="navbar-list">
        <li><a target="_blank" href="https://monogramcc.com/how-it-works/">how it works</a></li>
        <li>workflows</li>
        <li><a target="_blank" href="https://monogramcc.com/download/">downloads</a></li>
        <li><a target="_blank" href="https://monogramcc.com/blog/">blog</a></li>
        <li><a target="_blank" href="https://support.monogramcc.com/">support</a></li>
        <li><a target="_blank" href="https://monogramcc.com/shop/">shop</a></li>
        <li data-testid="currency">USD</li>
    </ul>
  </section>

 
</template>

<style>

* {
    
}

a, li {
    text-decoration: none;
    color: #ff8b68;
}


.navbar-list a:visited {
    color: #ff8b68;
    
}


.navbar {
    margin: 10px 2% 0 2%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #1a2456;
    

    border-radius: 2px;
    z-index: 10;
    
}

.navbar-list {
    display: flex;
    justify-content: space-between;
    list-style: none;
    width: 48%;
    padding-right: 2%;
    
}

#monogram{
    font-size: 20px;
    color: #ff8b68;
    padding-left: 2%;
}
</style>