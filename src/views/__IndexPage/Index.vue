<script setup>
    import { useProfileStore } from '~/stores/profile'
    import Header from '~/layout/Header.vue'
    import Services from '~/views/IndexPage/Services.vue'
    import CitySelect from '~/views/IndexPage/CitySelect.vue'
    import Test from '~/views/IndexPage/Test.vue'

    const profileStore = useProfileStore();
    profileStore.fetch();

</script>

<template>
  <div class="main-container" >
    <Header/>
    <CitySelect/>
    <Services :profileStore="profileStore" />
    <Test/>
  </div>
</template>
