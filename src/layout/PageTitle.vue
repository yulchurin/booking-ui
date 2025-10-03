<script setup>
    const props = defineProps({
        title: {
            type: String,
            required: true,
            default: () => null
        },
        description: {
            type: String,
            required: false,
            default: () => null
        },
    })
</script>


<template>
    <div class="page-title">
        <h1>{{title}}</h1>
        <div v-if="description" class="description">{{description}}</div>
    </div>
</template>

<style scoped>
    .page-title h1 {font-size: 18px;}
</style>
