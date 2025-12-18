<template>
  <div class="w-64 bg-gray-800 text-white h-full p-5">
    <div class="text-xl font-bold mb-5">Minimarket</div>
    <ul>
      <li class="mb-4">
        <router-link to="/" class="hover:bg-gray-700 p-2 rounded">Categorias</router-link>
      </li>
      <li class="mb-4">
        <router-link to="/analytics" class="hover:bg-gray-700 p-2 rounded">Productos</router-link>
      </li>
      <li class="mb-4">
        <router-link to="/reports" class="hover:bg-gray-700 p-2 rounded">Entradas</router-link>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
export default {
  name: 'Sidebar',
};
</script>

<style scoped>

</style>