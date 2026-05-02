<template>
  <q-item
    class="hover:bg-gray-100 mx-3 my-2 rounded-md group hover:text-white"
    clickable
    to="link"
    active-class="bg-gray-950 text-white"
  >
    <q-item-section
      v-if="icon"
      avatar
    >
      <q-icon class="group-hover:text-white" :name="icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label class="group-hover:text-white">{{ title }}</q-item-label>

    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
export interface EssentialLinkProps {
  title: string;
  link?: string;
  icon?: string;
};

withDefaults(defineProps<EssentialLinkProps>(), {
  link: '/',
  icon: '',
});
</script>
